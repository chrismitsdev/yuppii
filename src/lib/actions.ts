'use server'

import {botSignal, clientIp, isSpamLike} from '@chrismitsdev/contact-mail'
import {headers} from 'next/headers'
import type {Locale} from 'next-intl'
import {
  check,
  email,
  flatten,
  type InferOutput,
  maxLength,
  minLength,
  nonEmpty,
  object,
  pipe,
  regex,
  safeParse,
  setSpecificMessage,
  string,
  transform,
  trim
} from 'valibot'
import {ContactFormInternal} from '@/src/components/email/contact-form-internal'
import {contactMailer} from '@/src/lib/contact-mailer'

setSpecificMessage(string, 'Πρέπει να είναι γράμματα & αριθμοί', 'el')
setSpecificMessage(string, 'Must contain only letters & numbers', 'en')
setSpecificMessage(nonEmpty, 'Υποχρεωτικό πεδίο', 'el')
setSpecificMessage(nonEmpty, 'Mandatory field', 'en')

function getValibotMessage(elMessage: string, enMessage: string) {
  return ({lang}: {lang?: string}) => (lang === 'el' ? elMessage : enMessage)
}

const ContactFormSchema = object({
  fullname: pipe(
    string(),
    nonEmpty(),
    trim(),
    minLength(
      5,
      getValibotMessage('Tουλάχιστον 5 χαρακτήρες', 'At least 5 characters')
    ),
    maxLength(
      25,
      getValibotMessage('Μέγιστο 25 χαρακτήρες', 'Maximum 25 characters')
    )
  ),
  email: pipe(
    string(),
    nonEmpty(),
    trim(),
    email(getValibotMessage('Μη έγκυρη μορφή email', 'Invalid email format'))
  ),
  phone: pipe(
    string(),
    nonEmpty(),
    trim(),
    // Drop spaces, dashes, dots and brackets; a leading 00 means +.
    transform((input) => input.replace(/[\s\-.()]/g, '').replace(/^00/, '+')),
    // Greek numbers (10 digits, optionally +30) or any international number.
    regex(
      /^(\+30)?\d{10}$|^\+\d{8,15}$/,
      getValibotMessage('Μη έγκυρος αριθμός τηλεφώνου', 'Invalid phone number')
    )
  ),
  message: pipe(
    string(),
    nonEmpty(),
    trim(),
    check(
      (input) => !isSpamLike(input),
      getValibotMessage(
        'Βρέθηκε ανεπιθύμητο μήνυμα. Δοκιμάστε να αναδιατυπώσετε.',
        'Spam-like message detected. Try rephrasing.'
      )
    )
  )
})

type ContactFormData = InferOutput<typeof ContactFormSchema>
type ContactFormErrors = Partial<Record<keyof ContactFormData, string>>
type ContactFormResponse =
  | {ok: null}
  | {ok: true}
  | {ok: false; type: 'validation' | 'api' | 'rateLimited' | 'tooFast'}

export type ContactFormActionState = {
  data: ContactFormData
  errors: ContactFormErrors
} & ContactFormResponse

export async function contactFormAction(
  locale: Locale,
  _prevState: ContactFormActionState,
  formData: FormData
): Promise<ContactFormActionState> {
  // Hidden field filled in: only bots do that. Pretend success.
  const signal = botSignal(formData)
  if (signal === 'honeypot') {
    return {...successState}
  }

  const data = Object.fromEntries(formData) as ContactFormData

  // Valibot
  const result = safeParse(ContactFormSchema, data, {lang: locale})
  if (!result.success) {
    const issues = flatten<typeof ContactFormSchema>(result.issues)

    return {
      data,
      errors: {
        fullname: issues.nested?.fullname?.[0],
        email: issues.nested?.email?.[0],
        phone: issues.nested?.phone?.[0],
        message: issues.nested?.message?.[0]
      },
      ok: false,
      type: 'validation'
    }
  }

  // Sent within seconds of the form appearing: usually a bot, but autofill
  // can be that quick, so ask to send again rather than drop it
  if (signal === 'too-fast') {
    return {
      data: result.output,
      errors: {},
      ok: false,
      type: 'tooFast'
    }
  }

  // Resend, rate-limited per IP (3 per 10 minutes, 10 per day)
  const sent = await contactMailer.send({
    ip: clientIp(await headers()),
    replyTo: result.output.email,
    fields: result.output,
    content: {react: ContactFormInternal(result.output)}
  })
  if (!sent.ok) {
    return {
      data: result.output,
      errors: {},
      ok: false,
      type: sent.reason === 'rate-limited' ? 'rateLimited' : 'api'
    }
  }

  return {...successState}
}

const successState: ContactFormActionState = {
  data: {
    fullname: '',
    email: '',
    phone: '',
    message: ''
  },
  errors: {},
  ok: true
}
