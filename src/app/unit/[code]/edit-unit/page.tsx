import { notFound } from "next/navigation"
import { Container } from "@mantine/core"
import { fetchUnitByCode } from "@/lib/api/artist"
import UnitEditForm from "./_components/unit-edit-form"

export default async function EditUnitPage({ params } : {
  params: Promise<{ code: string }>,
}) {
  const { code } = await params
  const unit = await fetchUnitByCode(code)

  if (!unit) {
    return notFound()
  }

  return (
    <Container>
      <UnitEditForm unit={unit} />
    </Container>
  )
}