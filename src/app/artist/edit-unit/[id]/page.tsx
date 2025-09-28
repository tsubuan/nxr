import { notFound } from "next/navigation"
import { Container } from "@mantine/core"
import { fetchUnit } from "@/lib/api/artist"
import UnitEditForm from "../../_components/unit/unit-edit-form"

export default async function UnitEditPage(props: {
  params: Promise<{ id: number }>
}) {
    const { id } = await props.params
    const unit = await fetchUnit(id)

    if (!unit) {
      notFound()
    }

  return (
    <Container size={'xs'}>
      <UnitEditForm unit={unit} />
    </Container>
  )
}