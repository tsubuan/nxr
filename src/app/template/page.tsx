import { notFound } from "next/navigation"
import { Suspense } from "react"
import { fetchTemplates } from "@/lib/api/template"
import Loading from "../_components/loading"
import TemplateList from "./_components/template-list"

export const dynamic = "force-dynamic"

export default async function TemplatePage() {
  const templates = fetchTemplates()
  if (!templates) {
    notFound()
  }

  return (
    <Suspense fallback={<Loading />}>
      <TemplateList templates={templates} />
    </Suspense>
  )
}
