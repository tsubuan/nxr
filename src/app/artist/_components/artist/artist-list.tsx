import { Avatar, Badge, Group, Table, TableScrollContainer, TableTbody, TableTd, TableTh, TableThead, TableTr, Text } from "@mantine/core"
import { Artist } from "@/lib/types/artist"
import ArtistCreateButton from "./artist-create-button"
import ArtistEditButton from "./artist-edit-button"
import ArtistDeleteButton from "./artist-delete-button"
import ScrollToTop from "@/app/_components/scroll-to-top"

export default async function ArtistList(props: {
  artists: Artist[],
}) {
  const artists = props.artists

  const rows = artists.map((artist) => (
    <TableTr key={artist.id}>
      <TableTd>
        <Group gap={'sm'}>
          <Avatar size={30} src={null} color={artist.checked ? 'pink' : 'gray'} />
          <Text fz={'md'} fw={500}>{artist.name}</Text>
        </Group>
      </TableTd>
      <TableTd>
        {artist.unitName && <Badge variant={'light'}>{artist.unitName}</Badge>}
      </TableTd>
      <TableTd>
        <Group gap={0} justify={'flex-end'}>
          <ArtistEditButton artist={artist} />
          <ArtistDeleteButton artist={artist} />
        </Group>
      </TableTd>
    </TableTr>
  ))

  return (
    <TableScrollContainer minWidth={380}>
      <Table verticalSpacing={'sm'}>
        <TableThead>
          <TableTr>
            <TableTh>Name</TableTh>
            <TableTh>Unit</TableTh>
            <TableTh style={{ textAlign: 'right' }}><ArtistCreateButton /></TableTh>
          </TableTr>
        </TableThead>
        <TableTbody>{rows}</TableTbody>
      </Table>
      <ScrollToTop />
    </TableScrollContainer>
  )
}