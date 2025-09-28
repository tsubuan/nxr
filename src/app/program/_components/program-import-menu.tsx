import Link from "next/link"
import { Button, Menu } from "@mantine/core"
import {
  IconBookmark,
  IconCheck,
  IconPlus,
  IconInfoCircle,
  IconLibrary,
  IconPlayerPlay
} from "@tabler/icons-react"
import { Program } from "@/lib/types/program"

export default function ProgramImportMenuButton(props: {
  program: Program,
}) {
  const { id, code, templateCode, downloaded } = props.program

  return (
    <Menu>
      <Menu.Target>
        <Button size={'compact-md'} color="lime">
          {downloaded ? <IconPlayerPlay /> : code ? <IconCheck /> : <IconPlus />}
        </Button>
      </Menu.Target>

      <Menu.Dropdown>
        <Menu.Item
          component={Link}
          leftSection={<IconBookmark />}
          disabled={!!templateCode}
          href={`/program/create-template/${id}`}
        >
          Create Template
        </Menu.Item>
        <Menu.Item
          component={Link}
          leftSection={<IconLibrary />}
          disabled={!!code}
          href={`/program/import/${id}`}
        >
          Import Program
        </Menu.Item>
        <Menu.Item
          component={Link}
          leftSection={downloaded ? <IconPlayerPlay /> : <IconInfoCircle />}
          href={`/program/detail/${id}`}
        >
          Program Info
        </Menu.Item>
      </Menu.Dropdown>
    </Menu>
  )
}