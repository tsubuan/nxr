'use client'
import { useRouter } from "next/navigation"
import { updateUnit } from "@/lib/api/artist"
import { UnitProps } from "@/lib/types/artist"
import UnitForm from "@/app/unit/_components/unit-form"

export default function UnitEditForm(props: {
  unit: UnitProps,
}) {
  const router = useRouter()

  const onSubmit = async (edited: UnitProps) => {
    updateUnit(edited).then(() => {
      router.back()
    })
  }

  return (
    <UnitForm
      initialValues={props.unit}
      onSubmit={onSubmit}
      onCancel={router.back}
    />
  )
}