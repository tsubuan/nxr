import { Container } from "@mantine/core"
import { fetchedDates } from "@/lib/api/program"
import FetchProgram from "./_components/fetch-program"

export default async function FetchProgramPage() {
  const dates = await fetchedDates()
  
  return (
    <Container size={'sm'}>
      <FetchProgram dates={dates} />
    </Container>
  )
}