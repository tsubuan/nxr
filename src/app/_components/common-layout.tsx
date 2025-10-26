import React from "react"
import {
  AppShell,
  AppShellFooter,
  AppShellHeader,
  AppShellMain
} from "@mantine/core"

export type CommonLayoutProps = {
  Header?: React.ReactNode,
  Footer?: React.ReactNode,
}

export default function CommonLayout(props: CommonLayoutProps & React.PropsWithChildren) {
  return (
    <AppShell
      header={{ height: 44 }}
      footer={{ height: 12 }}
      padding={'xs'}
    >
      <AppShellHeader>
        {props.Header}
      </AppShellHeader>
      <AppShellMain>
        {props.children}
      </AppShellMain>
      <AppShellFooter>
        {props.Footer}
      </AppShellFooter>
    </AppShell>
  )
}
