import React from "react"
import { Group } from "@mantine/core"
import CommonLayout from "../_components/common-layout"
import NavHeader from "../_components/nav-header"
import ReloadAll from "../_components/reload-all"
import AutoImport from "../_components/auto-import"

export default function RadikoLayout({
  children,
}: {
  children: React.ReactNode,
}) {
  const HeaderButtons = (
    <Group>
      <AutoImport />
      <ReloadAll />
    </Group>
  )

  return (
    <CommonLayout
      Header={
        <NavHeader rightSection={HeaderButtons} />
      }
    >
      {children}
    </CommonLayout>
  )
}
