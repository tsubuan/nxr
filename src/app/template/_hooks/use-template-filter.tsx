import { useLocalStorage } from "@mantine/hooks"
import { Template } from "@/lib/types/template"

export default function useTemplateFilter() {
  const [station, setStation] = useLocalStorage<string | null>({
    key: 'filter-station',
    defaultValue: null,
  })

  const filter = (template: Template) => {
    if (station && station !== template.stationCode) {
      return false
    }
    return true
  }

  return {
    station,
    setStation,
    filter,
  }
}