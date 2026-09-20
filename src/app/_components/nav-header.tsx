"use client"
import { ActionIcon, Flex, Group, Menu, Text } from "@mantine/core"
import {
  IconBookmark,
  IconBooks,
  IconBuildingBroadcastTower,
  IconCalendar,
  IconMenu2,
  IconRadio,
  IconSearch,
  IconUsers,
} from "@tabler/icons-react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import type React from "react"
import styles from "./nav-header.module.css"
import ToggleMode from "./toggle-mode"

const links = [
  { link: "/schedule", label: "Schedule", icon: <IconCalendar /> },
  { link: "/program", label: "Program", icon: <IconRadio /> },
  { link: "/search", label: "Search", icon: <IconSearch /> },
  { link: "/template", label: "Template", icon: <IconBookmark /> },
  { link: "/channel", label: "Channel", icon: <IconBooks /> },
  { link: "/station", label: "Station", icon: <IconBuildingBroadcastTower /> },
  { link: "/unit", label: "Artists", icon: <IconUsers /> },
]

type NavHeaderProps = { rightSection?: React.ReactNode }

export default function NavHeader(props: NavHeaderProps) {
  const pathname = usePathname()
  const linkItems = links.map((link) => (
    <Link
      key={link.label}
      href={link.link}
      className={`${styles.link} ${pathname.startsWith(link.link) ? `${styles.active}` : ""}`}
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
        <ActionIcon variant={"white"} hiddenFrom="sm">
          <IconMenu2 />
        </ActionIcon>
      </Menu.Target>
      <Menu.Dropdown>
        {links.map((link) => (
          <Menu.Item leftSection={link.icon} key={link.label} component={Link} href={link.link}>
            {link.label}
          </Menu.Item>
        ))}
      </Menu.Dropdown>
    </Menu>
  )

  return (
    <Flex align={"center"} justify={"space-between"} px={"md"}>
      <Group>
        {menuItems}
        <Group gap={1}>
          <IconRadio />
          <Text size="md" fw={700}>
            NxR
          </Text>
        </Group>
        <Group gap={"sm"} visibleFrom="sm">
          {linkItems}
        </Group>
      </Group>

      <Group>
        {props.rightSection}
        <ToggleMode />
      </Group>
    </Flex>
  )
}
