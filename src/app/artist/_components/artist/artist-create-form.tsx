'use client'
import { useRouter } from "next/navigation"
import { notifications } from "@mantine/notifications"
import { ArtistProps } from "@/lib/types/artist"
import { createArtist } from "@/lib/api/artist"
import ArtistForm from "./artist-form"

export default function ArtistCreateForm() {
  const router = useRouter()

  const initialValues: ArtistProps = {
    id: 0,
    name: '',
    birthday: null,
    unitCode: '',
    needFix: false,
    checked: false,
    sortOrder: 9999,
  }

  const onSubmit = async (edited: ArtistProps) => {
    createArtist(edited).then((res) => {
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
    <ArtistForm
      initialValues={initialValues}
      onSubmit={onSubmit}
      onCancel={router.back}
    />
  )
}