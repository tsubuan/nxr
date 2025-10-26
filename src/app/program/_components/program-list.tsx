import { Container, Flex } from "@mantine/core"
import { Program } from "@/lib/types/program"
import ScrollToTop from "@/app/_components/scroll-to-top"
import ProgramCard from "./program-card"

export default function ProgramList(props: {
  programs: Program[],
}) {
  return (
    <Container fluid>
      <Flex justify={'flex-start'} wrap={'wrap'} gap={'md'} w={'100%'}>
        {props.programs.map((program) => (
          <ProgramCard
            key={program.id}
            program={program}
          />
        ))}
      </Flex>
      <ScrollToTop />
    </Container>
  )
}