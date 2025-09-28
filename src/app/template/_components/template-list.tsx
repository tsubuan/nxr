'use client'
import { Flex } from "@mantine/core"
import { Template } from "@/lib/types/template"
import ScrollToTop from "@/app/_components/scroll-to-top"
import TemplateCard from "./template-card"

export default function TemplateList(props: {
  templates: Template[],
}) {
  return (
    <div>
      <Flex justify={'flex-start'} wrap="wrap" gap={'md'} w={'100%'}>
        {props.templates.map((template) => (
          <TemplateCard
            key={template.id}
            template={template}
          />
        ))}
      </Flex>
      <ScrollToTop />
    </div>
  )
}