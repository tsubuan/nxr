import { notFound } from "next/navigation"
import CommonModal from "@/app/_components/common-modal"
import TemplateDetail from "@/app/template/_components/template-detail"
import { fetchTemplate } from "@/lib/api/template"

export default async function TemplateDetailModal(props: {
  params: Promise<{ id: number }>,
}) {
    const { id } = await props.params
    const template = await fetchTemplate(id)
    if (!template) {
      notFound()
    }
  
  return (
    <CommonModal title="Template Detail">
      <TemplateDetail template={template} />
    </CommonModal>
  )
}