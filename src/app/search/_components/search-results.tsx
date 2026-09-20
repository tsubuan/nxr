import { Flex } from "@mantine/core"
import type { Program } from "@/lib/types/program"
import ResultCard from "./result-card"

export default function SearchResults(props: { programs: ReadonlyArray<Program> }) {
  const { programs } = props

  return (
    <Flex justify={"flex-start"} wrap={"wrap"} gap={"md"} w={"100%"}>
      {programs.map((program) => (
        <ResultCard key={program.stationCode + program.dateTime} program={program} />
      ))}
    </Flex>
  )
}
