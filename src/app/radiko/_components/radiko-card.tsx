import CommonCard from "@/app/_components/common-card"
import { Radiko } from "@/lib/types/radiko"
import RadikoEditButton from "./radiko-edit-button"
import RadikoDeleteButton from "./radiko-delete-button"
import { Group } from "@mantine/core"
import RadikoProgramButton from "./radiko-program-button"
import RadikoTemplateButton from "./radiko-template-button"

export default function RadikoCard(props: {
  radiko: Radiko,
}) {
  const { radiko } = props
  const artists = radiko.artists.length>0 ? radiko.artists.join(" ") : radiko.performers

  return (
    <CommonCard
      title={radiko.title}
      stationCode={radiko.stationCode}
      artwork={radiko.artwork}
      dateTime={radiko.dateTime}
      duration={radiko.duration}
      artists={artists}
      info={radiko.info}
      description={radiko.description}
      height={240}
      editButton={<RadikoEditButton {...props} />}
      deleteButton={<RadikoDeleteButton {...props} />}
    >
      <Group gap={4}>
        <RadikoProgramButton {...props} />
        <RadikoTemplateButton {...props} />
      </Group>
    </CommonCard>
  )
}