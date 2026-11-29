import {ContactFormInternal} from '../src/components/email/contact-form-internal'

// Preview for `pnpm email`: renders the real template with sample data.
export default function ContactFormInternalPreview() {
  return (
    <ContactFormInternal
      fullname='Maria Papadopoulou'
      email='maria@example.com'
      phone='+306900000000'
      message='Γεια σας! Θα θέλαμε να κλείσουμε ένα πάρτι γενεθλίων για 15 παιδιά το Σάββατο. Είναι διαθέσιμο;'
    />
  )
}
