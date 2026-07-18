import { Flex } from "@mantine/core"
import { use } from "react"
import ScrollToTop from "@/app/_components/scroll-to-top"
import type { Template } from "@/lib/types/template"
import TemplateCard from "./template-card"

export default function TemplateList(props: { templates: Promise<Template[]> }) {
  const templates = use(props.templates)
  return (
    <div>
      <Flex justify={"flex-start"} wrap="wrap" gap={"md"} w={"100%"}>
        {templates.map((template) => (
          <TemplateCard key={template.id} template={template} />
        ))}
      </Flex>
      <ScrollToTop />
    </div>
  )
}
