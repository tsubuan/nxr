import { Center, Container, Loader } from "@mantine/core";

export default function Loading() {
  return (
    <Container pt={'180px'} pb={'120px'}>
      <Center>
        <Loader
          color="blue"
          size={'120px'}
          type="dots"
        />
      </Center>
    </Container>
  )
}