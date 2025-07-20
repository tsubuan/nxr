'use client'
import { useEffect, useState } from "react"
import { ComboboxData, Select, SelectProps } from "@mantine/core"
import { fetchUnitOptions } from "@/lib/api/artist"

type UnitSelectProps = SelectProps & {
  required?: boolean,
  handleSelect?: (unit: string | null) => void,
}

export default function UnitSelect({
  handleSelect,
  required = false,
  ...rest
}: UnitSelectProps) {
  const [data, setData] = useState<ComboboxData>([])

  useEffect(() => {
    const unitOptions = async () => {
      await fetchUnitOptions().then((data) => setData(data))
    }
    unitOptions()
  }, [])

  return (
    <Select
      placeholder="Unit..."
      data={data}
      clearable={!required}
      {...rest}
    />
  )
}