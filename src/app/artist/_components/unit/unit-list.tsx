import { TableTr, TableTd, Group, Avatar, ActionIcon, Text, Table, TableScrollContainer, TableTbody, TableTh, TableThead } from "@mantine/core"
import { IconTrash } from "@tabler/icons-react"
import { Unit } from "@/lib/types/artist"
import UnitEditButton from "./unit-edit-button"
import UnitCreateButton from "./unit-create-button"

export default async function UnitList(props: {
  units: Unit[],
}) {
  const units = props.units

  const rows = units.map((unit) => (
    <TableTr key={unit.id}>
      <TableTd>
        <Group gap={'sm'}>
          <Avatar size={48} src={null} color={unit.checked ? 'green' : 'gray'} />
          <Text fz={'md'} fw={500}>{unit.name}</Text>
        </Group>
      </TableTd>
      <TableTd>
        <Group gap={0} justify={'center'}>
          <UnitEditButton unit={unit} />
          <ActionIcon variant={'subtle'} color="red">
            <IconTrash size={24} stroke={1.5} />
          </ActionIcon>
        </Group>
      </TableTd>
    </TableTr>
  ))

  return (
    <TableScrollContainer minWidth={'sm'}>
      <Table verticalSpacing={'sm'}>
        <TableThead>
          <TableTr>
            <TableTh>Name</TableTh>
            <TableTh style={{ textAlign: 'right' }}><UnitCreateButton /></TableTh>
          </TableTr>
        </TableThead>
        <TableTbody>{rows}</TableTbody>
      </Table>
    </TableScrollContainer>
  )
}