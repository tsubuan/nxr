import React from "react"
import { Group } from "@mantine/core"
import CommonLayout from "../_components/common-layout"
import NavHeader from "../_components/nav-header"
import ArtistCreateButton from "./_components/artist/artist-create-button"
import UnitCreateButton from "./_components/unit/unit-create-button"

export default function ArtistLayout(props: {
  children: React.ReactNode,
}) {
  const navHeader = (
    <NavHeader
      rightSection={
        <Group gap={0}>
          <ArtistCreateButton />
          <UnitCreateButton />
        </Group>
      }
    />
  )

  return (
    <CommonLayout Header={navHeader}>
      {props.children}
    </CommonLayout>
  )
}
