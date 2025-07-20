import { Flex } from "@mantine/core"
import { Radiko } from "@/lib/types/radiko"
import CompactRadikoCard from "./compact-radiko-card"

type TodaysRadikoListProps = {
  radikos: Radiko[],
}

export default function TodaysRadikoList(props: TodaysRadikoListProps) {
  return (
    <Flex justify={'flex-start'} wrap={'wrap'} gap={'md'} mt={'md'} w={'100%'}>
      {props.radikos.map((radiko) => (
        <CompactRadikoCard
          key={radiko.id}
          radiko={radiko}
        />
      ))}
    </Flex>
  )
}