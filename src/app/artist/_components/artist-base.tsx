'use client'
import { Unit } from "@/lib/types/artist"
import UnitList from "./unit-list"
import { Stack } from "@mantine/core"

export default function ArtistBase(props: {
  units: Unit[],
}) {
  return (
    <>
      <Stack align="center" gap={'md'} w="100%">
        <UnitList units={props.units} />
      </Stack>
    </>
  )
}