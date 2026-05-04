import { useRouter } from "next/navigation"
import { notifications } from "@mantine/notifications"
import { updateArtist } from "@/lib/api/artist"
import { Artist, ArtistProps } from "@/lib/types/artist"
import ArtistForm from "../../../_components/artist-form"

export default function ArtistEditForm(props: {
  artist: Artist,
  onCancel: () => void,
}) {
  const artist = props.artist
  const router = useRouter()

  const initialValues = {
    id: artist.id,
    code: artist.code,
    name: artist.name,
    birthday: artist.birthday,
    unitCode: artist.unitCode,
    needFix: artist.needFix,
    checked: artist.checked,
    sortOrder: artist.sortOrder,
  }

  const onSubmit = async (edited: ArtistProps) => {
    updateArtist(edited).then((res) => {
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
      onCancel={props.onCancel}
    />
  )
}