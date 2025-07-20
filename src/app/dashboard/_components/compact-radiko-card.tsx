import CompactCard from "@/app/_components/compact-card"
import { Radiko } from "@/lib/types/radiko"

type CompactRadikoCardProps = {
  radiko: Radiko,
}

export default function CompactRadikoCard(props: CompactRadikoCardProps) {
  const radiko = props.radiko

  return (
    <CompactCard
      title={radiko.title}
      artists={radiko.performers}
      artwork={radiko.artwork}
      datetime={radiko.dateTime}
      duration={radiko.duration}
    />
  )
}