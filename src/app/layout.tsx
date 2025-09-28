import '@mantine/core/styles.css'
import '@mantine/notifications/styles.css'
import React from 'react'
import {
  mantineHtmlProps,
  ColorSchemeScript,
  MantineProvider
} from '@mantine/core'
import { ModalsProvider } from '@mantine/modals'
import { Notifications } from '@mantine/notifications'
import { NuqsAdapter } from 'nuqs/adapters/next/app'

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
            {modal}
            <NuqsAdapter>{children}</NuqsAdapter>
          </ModalsProvider>
          <Notifications />
        </MantineProvider>
      </body>
    </html>
  )
}