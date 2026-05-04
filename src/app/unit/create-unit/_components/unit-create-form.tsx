'use client'
import { useRouter } from "next/navigation"
import { notifications } from "@mantine/notifications"
import { createUnit } from "@/lib/api/artist"
import { UnitProps } from "@/lib/types/artist"
import UnitForm from "../../_components/unit-form"

export default function UnitCreateForm() {
  const router = useRouter()

  const initialValues: UnitProps = {
    id: 0,
    code: '',
    name: '',
    checked: false,
    sortOrder: 9999,
  }

  const onSubmit = async (edited: UnitProps) => {
    createUnit(edited).then((res) => {
      if (res.success) {
        router.back()
      } else {
        notifications.show({
          title: 'Error',
          color: 'red',
          message: res.message,
        })
      }
    })
  }

  return (
    <UnitForm
      initialValues={initialValues}
      onSubmit={onSubmit}
      onCancel={router.back}
    />
  )
}