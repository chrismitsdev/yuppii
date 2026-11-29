import {
  Body,
  Column,
  Container,
  Font,
  Head,
  Heading,
  Hr,
  Html,
  Img,
  Link,
  Row,
  Section,
  Tailwind,
  Text
} from 'react-email'
import type {ContactFormActionState} from '@/src/lib/actions'

function ContactFormInternal({
  fullname,
  email,
  phone,
  message
}: ContactFormActionState['data']) {
  return (
    <Html>
      <Head>
        <Font
          webFont={{
            url: 'https://fonts.gstatic.com/s/arima/v5/neIFzCqmt4Aup9CG_oC-Nw.woff2',
            format: 'woff2'
          }}
          fontFamily='Arima'
          fontWeight={400}
          fontStyle='normal'
          fallbackFontFamily='Verdana'
        />
      </Head>
      <Tailwind>
        <Body className='m-0 bg-[#fcf6ee] text-black'>
          <Container className='max-w-xl'>
            <Section className='px-4 pt-8 pb-6'>
              <Row className='mb-8'>
                <Link href='https://www.yuppii.gr/el'>
                  <Img
                    className='w-full'
                    src='https://www.yuppii.gr/email-logo.png'
                    alt='Yuppii luna park logo'
                  />
                </Link>
              </Row>
              <Row>
                <Heading
                  className='my-0 text-[#641213]'
                  as='h3'
                >
                  Νέα υποβολή φόρμας
                </Heading>
              </Row>
            </Section>

            <Hr
              style={{
                borderTop: '1px solid #641213'
              }}
              className='my-0'
            />

            <Section className='px-4 pt-6 pb-8'>
              <Row className='mb-6'>
                <Column>
                  <Heading
                    as='h4'
                    className='my-0 leading-6 text-[#641213]'
                  >
                    Ονοματεπώνυμο:
                  </Heading>
                  <Text className='my-0'>{fullname}</Text>
                </Column>
              </Row>
              <Row className='mb-6'>
                <Column>
                  <Heading
                    as='h4'
                    className='my-0 leading-6 text-[#641213]'
                  >
                    Email:
                  </Heading>
                  <Link
                    className='text-sm leading-6 text-[#641213]'
                    href={`mailto:${email}`}
                  >
                    {email}
                  </Link>
                </Column>
              </Row>
              <Row className='mb-6'>
                <Column>
                  <Heading
                    as='h4'
                    className='my-0 leading-6 text-[#641213]'
                  >
                    Τηλέφωνο:
                  </Heading>
                  <Link
                    className='text-sm leading-6 text-[#641213]'
                    href={`tel:${phone}`}
                  >
                    {phone}
                  </Link>
                </Column>
              </Row>
              <Row className='mb-6'>
                <Column>
                  <Heading
                    as='h4'
                    className='my-0 leading-6 text-[#641213]'
                  >
                    Μήνυμα:
                  </Heading>
                  <Text className='my-0'>
                    {message || 'Ο χρήστης δεν άφησε κάποιο μήνυμα'}
                  </Text>
                </Column>
              </Row>
            </Section>
          </Container>
        </Body>
      </Tailwind>
    </Html>
  )
}

ContactFormInternal.displayName = 'ContactFormInternal'

export {ContactFormInternal}
