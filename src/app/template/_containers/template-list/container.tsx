import { fetchTemplates } from "@/lib/api/template"
import TemplateList from "../../_components/template-list"
import { fetchStationOptions } from "@/lib/api/station"

export default async function TemplateListContainer() {
  const [templates, stationOptions] = await Promise.all([
    fetchTemplates(),
    fetchStationOptions(),
  ])
  
  return <TemplateList templates={templates} stationOptions={stationOptions} />
}