'use client'

import {
  LoaderCircleIcon,
  MailIcon,
  MessageSquareIcon,
  PhoneIcon,
  SendHorizonalIcon,
  UserIcon
} from 'lucide-react'
import {useLocale, useTranslations} from 'next-intl'
import {useActionState, useEffect, useState} from 'react'
import {toast} from 'react-hot-toast'
import {Section} from '@/src/components/section'
import {Button} from '@/src/components/ui/button'
import {FormField} from '@/src/components/ui/form-field'
import {type ContactFormActionState, contactFormAction} from '@/src/lib/actions'

const initialState: ContactFormActionState = {
  data: {
    fullname: '',
    email: '',
    phone: '',
    message: ''
  },
  errors: {},
  ok: null
}

function ContactForm() {
  const locale = useLocale()
  const [state, action, isPending] = useActionState(
    contactFormAction.bind(null, locale),
    initialState
  )
  const t = useTranslations('Pages.Contact.ContactForm')
  // When the form appeared; sends within seconds of it are bots
  const [startedAt, setStartedAt] = useState('')

  useEffect(() => {
    setStartedAt(String(Date.now()))
  }, [])

  useEffect(() => {
    if (state.ok === null) return

    if (state.ok) {
      toast.success(t('toast.success.description'))
    } else if (!state.ok) {
      toast.error(t(`toast.error.${state.type}.description`))
    }
  }, [state, t])

  return (
    <Section
      title={t('title')}
      subtitle={t('subtitle')}
    >
      <article>
        <form
          action={action}
          noValidate
        >
          {/* Honeypot: off-screen, so only bots fill it in */}
          <input
            className='absolute left-[-9999px] size-px opacity-0'
            type='text'
            name='website'
            tabIndex={-1}
            autoComplete='off'
            aria-hidden
          />
          <input
            type='hidden'
            name='startedAt'
            value={startedAt}
          />
          <div className='mb-6 space-y-6'>
            <FormField
              icon={UserIcon}
              label={t('fields.fullname')}
              defaultValue={state.data.fullname}
              error={state.errors.fullname}
              disabled={isPending}
              id='fullname'
              name='fullname'
              type='text'
              autoComplete='name'
            />
            <FormField
              icon={MailIcon}
              label={t('fields.email')}
              defaultValue={state.data.email}
              error={state.errors.email}
              disabled={isPending}
              id='email'
              name='email'
              type='email'
              autoComplete='email'
            />
            <FormField
              icon={PhoneIcon}
              label={t('fields.phone')}
              defaultValue={state.data.phone}
              error={state.errors.phone}
              disabled={isPending}
              id='phone'
              name='phone'
              type='tel'
              autoComplete='tel'
            />
            <FormField
              icon={MessageSquareIcon}
              label={t('fields.message')}
              defaultValue={state.data.message}
              error={state.errors.message}
              disabled={isPending}
              id='message'
              name='message'
              fieldType='textarea'
            />
            <Button
              type='submit'
              disabled={isPending}
            >
              <span>{t('submit')}</span>
              {isPending ? (
                <LoaderCircleIcon className='animate-spin' />
              ) : (
                <SendHorizonalIcon />
              )}
            </Button>
          </div>
        </form>
      </article>
    </Section>
  )
}

ContactForm.displayName = 'ContactForm'

export {ContactForm}
