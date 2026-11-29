'use server'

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
import {sendContactForm} from '@/src/lib/send-contact-form'
import {bannedPatterns} from '@/src/lib/utils'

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
      (input) => !bannedPatterns.some((pattern) => pattern.test(input)),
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
  | {ok: false; type: 'validation' | 'api'}

export type ContactFormActionState = {
  data: ContactFormData
  errors: ContactFormErrors
} & ContactFormResponse

export async function contactFormAction(
  locale: Locale,
  _prevState: ContactFormActionState,
  formData: FormData
): Promise<ContactFormActionState> {
  // Honeypot: hidden from people, so only bots fill it in. Pretend success.
  if (formData.get('website')) {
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

  // Resend
  const error = await sendContactForm(result.output)
  if (error) {
    return {
      data: result.output,
      errors: {},
      ok: false,
      type: 'api'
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
