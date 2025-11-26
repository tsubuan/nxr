'use client'
import Link from "next/link"
import { Button, Grid, GridCol, Group } from "@mantine/core"
import { Template } from "@/lib/types/template"
import CommonCard from "@/app/_components/common-card"
import TemplateEditButton from "./template-edit-button"
import TempalteDeleteButton from "./template-delete-button"

export default function TemplateCard(props: {
  template: Template,
}) {
  const template = props.template

  return (
    <CommonCard
      title={template.title}
      stationCode={template.stationCode}
      stationName={template.stationName}
      artwork={template.artwork}
      height={130}
    >
      <Grid align={'center'} mx={1}>
        <GridCol span={'auto'}>
          <Button
            component={Link}
            color="lime"
            size={'xs'}
            radius={'sm'}
            href={`/template/${template.id}`}
            fullWidth
          >
            {template.code}
          </Button>
        </GridCol>
        <GridCol span={3}>
          <Group justify={'flex-end'} gap={4}>
            <TemplateEditButton {...props} />
            <TempalteDeleteButton {...props} />
          </Group>
        </GridCol>
      </Grid>
    </CommonCard>
  )
}