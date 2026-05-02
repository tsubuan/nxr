import '@mantine/core/styles.css'
import '@mantine/notifications/styles.css'
import '@mantine/dates/styles.css'
import React from 'react'
import {
  mantineHtmlProps,
  ColorSchemeScript,
  MantineProvider
} from '@mantine/core'
import { DatesProvider } from '@mantine/dates'
import { ModalsProvider } from '@mantine/modals'
import { Notifications } from '@mantine/notifications'
import { NuqsAdapter } from 'nuqs/adapters/next/app'
import 'dayjs/locale/ja'

export const metadata = {
  title: 'NxR',
  description: 'Next Radio',
}

export default function RootLayout({
  children,
  modal,
}: {
  children: React.ReactNode,
  modal: React.ReactNode,
}) {
  return (
    <html lang="ja" {...mantineHtmlProps}>
      <head>
        <ColorSchemeScript />
      </head>
      <body>
        <MantineProvider>
          <ModalsProvider>
            <DatesProvider settings={{ locale: 'ja', firstDayOfWeek: 1 }}>
              {modal}
              <NuqsAdapter>{children}</NuqsAdapter>
            </DatesProvider>
          </ModalsProvider>
          <Notifications />
        </MantineProvider>
      </body>
    </html>
  )
}