import { Flex } from "@mantine/core"
import { Program } from "@/lib/types/program"
import CompactProgramCard from "./compact-program-card"

type TodaysProgramListProps = {
  programs: Program[],
}

export default function TodaysProgramList(props: TodaysProgramListProps) {
  return (
    <Flex justify={'flex-start'} wrap={'wrap'} gap={'md'} mt={'md'} w={'100%'}>
      {props.programs.map((program) => (
        <CompactProgramCard
          key={program.id}
          program={program}
        />
      ))}
    </Flex>
  )
}