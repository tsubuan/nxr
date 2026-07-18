import { IconBuildingBroadcastTower } from "@tabler/icons-react"
import { useQueryState } from "nuqs"
import StationSelect from "@/app/_components/station-select"

export default function SearchStation() {
  const [station, setStation] = useQueryState("st")

  const handleSelect = (value: string | null) => {
    setStation(value, { shallow: false })
  }

  return (
    <StationSelect
      value={station}
      handleSelect={handleSelect}
      leftSection={<IconBuildingBroadcastTower />}
      style={{ width: "16em" }}
    />
  )
}
