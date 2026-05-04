'use client'
import { Flex, Tooltip } from "@mantine/core"
import { Unit } from "@/lib/types/artist"
import UnitCard from "./unit-card"
import UnitAddButton from "./unit-add-button"

export default function UnitList(props: {
  units: Unit[],
}) {
  const units = props.units

  return (
    <>
      <Flex justify="flex-start" gap={'sm'} align="center" wrap="wrap">
        {units.map((unit) => (
          <UnitCard
            key={unit.id}
            code={unit.code}
            name={unit.name}
            profileUrl={unit.profileUrl}
            artists={unit.artists.map((artist) => artist.name)}
          />
        ))}
        <Tooltip label="Add New Unit">
          <UnitAddButton />
        </Tooltip>
      </Flex>
    </>
  )
}