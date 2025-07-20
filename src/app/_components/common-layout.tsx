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

const CommonLayout: React.FC<React.PropsWithChildren<CommonLayoutProps>> = props => {
  return (
    <AppShell
      header={{ height: 52 }}
      footer={{ height: 12 }}
      padding={'sm'}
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

export default CommonLayout