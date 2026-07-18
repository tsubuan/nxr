import { Select, type SelectProps } from "@mantine/core"
import { useContext } from "react"
import { StationOptionsContext } from "@/lib/context/station-options-context"

type StationSelectProps = SelectProps & { required?: boolean; handleSelect?: (station: string | null) => void }

export default function StationSelect({ handleSelect, required = false, ...rest }: StationSelectProps) {
  const stationOptions = useContext(StationOptionsContext)

  return (
    <Select
      placeholder="Select station"
      data={stationOptions}
      onChange={handleSelect}
      clearable={!required}
      {...rest}
    />
  )
}
