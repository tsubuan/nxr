import { Suspense } from "react"
import { notFound } from "next/navigation"
import { fetchTemplate } from "@/lib/api/template"
import TemplateDetail from "../_components/template-detail"
import Loading from "@/app/_components/loading"

export default async function TemplateDetailPage(props: {
  params: Promise<{ id: number }>
}) {
  const { id } = await props.params
  const template = await fetchTemplate(id)
  if (!template) {
    notFound()
  }

  return (
    <Suspense fallback={<Loading />}>
      <TemplateDetail template={template} />
    </Suspense>
  )
}
