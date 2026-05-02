'use client'
import { Flex } from "@mantine/core"
import { Unit } from "@/lib/types/artist"
import UnitCard from "./unit-card"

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
      </Flex>
    </>
  )
}