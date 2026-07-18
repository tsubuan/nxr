"use client"
import { useRouter } from "next/navigation"
import UnitForm from "@/app/unit/_components/unit-form"
import { updateUnit } from "@/lib/api/artist"
import type { UnitProps } from "@/lib/types/artist"

export default function UnitEditForm(props: { unit: UnitProps }) {
  const router = useRouter()

  const onSubmit = async (edited: UnitProps) => {
    updateUnit(edited).then(() => {
      router.back()
    })
  }

  return <UnitForm initialValues={props.unit} onSubmit={onSubmit} onCancel={router.back} />
}
