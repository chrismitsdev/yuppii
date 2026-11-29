import {Resend} from 'resend'
import {ContactFormInternal} from '@/src/components/email/contact-form-internal'
import type {ContactFormActionState} from '@/src/lib/actions'

const resend = new Resend(process.env.RESEND_API_KEY)

export async function sendContactForm(
  formData: ContactFormActionState['data']
) {
  const from = process.env.CONTACT_EMAIL_FROM
  const to = process.env.CONTACT_EMAIL_TO
  const cc = process.env.CONTACT_EMAIL_CC

  if (!from || !to) {
    const error = new Error('CONTACT_EMAIL_FROM or CONTACT_EMAIL_TO is not set')
    console.error(error.message)
    return error
  }

  try {
    const {error} = await resend.emails.send({
      from,
      to: splitAddresses(to),
      cc: cc ? splitAddresses(cc) : undefined,
      replyTo: formData.email,
      subject: `Φόρμα επικοινωνίας - Yuppii Luna Park${subjectTag()}`,
      react: ContactFormInternal(formData)
    })

    if (error) {
      console.error(error)
      return error
    }
  } catch (error) {
    console.error(`sendContactForm() catch block error: ${error}`)
    return error instanceof Error ? error : new Error(String(error))
  }
}

/**
 * Marks test emails in the subject. VERCEL_ENV (not NODE_ENV, which is
 * 'production' on preview deployments too) tells the live site apart; it is
 * unset when running locally without the Vercel env.
 */
function subjectTag(): string {
  switch (process.env.VERCEL_ENV) {
    case 'production':
      return ''
    case 'preview':
      return ' (Preview)'
    default:
      return ' (Dev mode)'
  }
}

/** Comma-separated env value to a list of addresses. */
function splitAddresses(value: string): string[] {
  return value
    .split(',')
    .map((address) => address.trim())
    .filter(Boolean)
}
