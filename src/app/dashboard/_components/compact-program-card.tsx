import CompactCard from "@/app/_components/compact-card"
import { Program } from "@/lib/types/program"

type CompactProgramCardProps = {
  program: Program,
}

export default function CompactProgramCard(props: CompactProgramCardProps) {
  const program = props.program

  return (
    <CompactCard
      title={program.title}
      artists={program.artists}
      artwork={program.artwork}
      datetime={program.dateTime}
      duration={program.duration}
    />
  )
}