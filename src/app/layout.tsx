import '@mantine/core/styles.css'
import '@mantine/notifications/styles.css'
import {
  mantineHtmlProps,
  ColorSchemeScript,
  MantineProvider
} from '@mantine/core'
import { ModalsProvider } from '@mantine/modals'
import { Notifications } from '@mantine/notifications'
import React from 'react'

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
            {children}
          </ModalsProvider>
          <Notifications />
        </MantineProvider>
      </body>
    </html>
  )
}