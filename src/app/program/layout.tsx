import React from "react"
import { Group } from "@mantine/core"
import CommonLayout from "../_components/common-layout"
import NavHeader from "../_components/nav-header"
import ReloadAll from "../_components/reload-all"
import ScanProgram from "../_components/scan-program"

export default function ProgramLayout({
  children,
}: {
  children: React.ReactNode,
}) {
  const HeaderButtons = (
    <Group>
      <ReloadAll />
      <ScanProgram />
    </Group>
  )

  return (
    <CommonLayout
      Header={
        <NavHeader
          rightSection={HeaderButtons}
        />
      }
    >
      {children}
    </CommonLayout>
  )
}
