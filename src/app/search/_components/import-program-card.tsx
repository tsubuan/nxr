import { Program } from "@/lib/types/program"
import CommonCard from "@/app/_components/common-card"

export default function ImportProgramCard(props: {
  program: Program,
}) {
  const program = props.program

  return (
    <CommonCard
      height={240}
      title={program.title}
      stationCode={program.stationCode}
      artwork={program.artwork}
      dateTime={program.dateTime}
      duration={program.duration}
      artists={program.artists}
      info={program.info}
      description={program.description}
    >
    </CommonCard>
  )
}