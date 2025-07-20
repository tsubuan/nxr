import React from "react"
import Link from "next/link"
import { ActionIcon, Group } from "@mantine/core"
import { IconPlus } from "@tabler/icons-react"
import CommonLayout from "../_components/common-layout"
import NavHeader from "../_components/nav-header"

type ChannelLayoutProps = {
}

const ChannelLayout: React.FC<React.PropsWithChildren<ChannelLayoutProps>> = props => {
  const actionIcons = (
    <Group>
      <ActionIcon
        title="Create New Channel"
        component={Link}
        radius={'xl'}
        href={'/channel/create'}
      >
        <IconPlus />
      </ActionIcon>
    </Group>
  )

  return (
    <CommonLayout
      Header={<NavHeader rightSection={actionIcons} />}
    >
      {props.children}
    </CommonLayout>
  )
}

export default ChannelLayout