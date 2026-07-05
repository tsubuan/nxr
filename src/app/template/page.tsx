import { Suspense } from "react"
import { notFound } from "next/navigation"
import { fetchTemplates } from "@/lib/api/template"
import TemplateList from "./_components/template-list"
import Loading from "../_components/loading"

export const dynamic = 'force-dynamic'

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