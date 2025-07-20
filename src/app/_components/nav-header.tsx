'use client'
import React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { ActionIcon, Flex, Group, Menu, Text } from "@mantine/core"
import {
  IconBookmark,
  IconBooks,
  IconBuildingBroadcastTower,
  IconDashboard,
  IconMenu2,
  IconNotebook,
  IconRadio,
  IconUsers,
} from "@tabler/icons-react"
import ToggleMode from "./toggle-mode"
import styles from "./nav-header.module.css"

const links = [
  { link: '/dashboard', label: 'Dashboard', icon: <IconDashboard /> },
  { link: '/radiko', label: 'Radiko', icon: <IconRadio /> },
  { link: '/program', label: 'Program', icon: <IconNotebook /> },
  { link: '/template', label: 'Template', icon: <IconBookmark /> },
  { link: '/channel', label: 'Channel', icon: <IconBooks /> },
  { link: '/station', label: 'Station', icon: <IconBuildingBroadcastTower />},
  { link: '/artist', label: 'Artist', icon: <IconUsers />}
]

type NavHeaderProps = {
  leftSection?: React.ReactNode,
  rightSection?: React.ReactNode,
}

export default function NavHeader(props: NavHeaderProps) {
  const pathname = usePathname()
  const linkItems = links.map((link) => (
    <Link
      key={link.label}
      href={link.link}
      className={`${styles.link} ${pathname.startsWith(link.link) ? `${styles.active}` : ''}`}
    >
      <Group gap={1}>
        {link.icon}
        <Text visibleFrom="md">{link.label}</Text>
      </Group>
    </Link>
  ))

  const menuItems = (
    <Menu shadow="sm" width={180}>
      <Menu.Target>
        <ActionIcon variant={'white'} hiddenFrom="sm">
          <IconMenu2 />
        </ActionIcon>
      </Menu.Target>
      <Menu.Dropdown>
        {links.map((link) => (
          <Menu.Item
            key={link.label}
            component={Link}
            href={link.link}
          >
            {link.label}
          </Menu.Item>
        ))}
      </Menu.Dropdown>
    </Menu>
  )

  return (
    <>
      <Flex align={'center'} justify={'space-between'} px={'md'}>
        <Group>
          <Group gap={1}>
            <IconRadio /><Text size='md' fw={700} visibleFrom="sm">NxR</Text>
          </Group>
          {props.leftSection}
          <Group gap={'sm'} visibleFrom="sm">
            {linkItems}
          </Group>
        </Group>

        <Group>
          {props.rightSection}
          {menuItems}
          <ToggleMode />
        </Group>
      </Flex>
    </>
  )
}