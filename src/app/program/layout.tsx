import React from "react"
import { Group } from "@mantine/core"
import CommonLayout from "../_components/common-layout"
import NavHeader from "../_components/nav-header"
import ScanProgram from "./_components/scan-program"
import DownloadProgram from "./_components/download-program"

export default function ProgramLayout(props: {
  children: React.ReactNode,
}) {
  const HeaderButtons = (
    <Group>
      <ScanProgram />
      <DownloadProgram />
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
      {props.children}
    </CommonLayout>
  )
}
