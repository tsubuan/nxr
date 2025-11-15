import { Button } from "@mantine/core"
import CommonCard from "@/app/_components/common-card"
import { Program } from "@/lib/types/program"
import ImportButton from "./import-button"
import classes from "./result-card.module.css"

export default function ResultCard(props: {
  program: Program,
}) {
  const { program } = props

  return (
    <CommonCard
      height={240}
      title={program.title}
      stationCode={program.stationCode}
      stationName={program.stationName}
      artwork={program.artwork}
      dateTime={program.dateTime}
      duration={program.duration}
      artists={program.artists}
      info={program.info}
      description={program.description}
    >
      {program.id ? (
        <Button
          fullWidth
          disabled
          className={classes.button}
          radius="md"
          size="md"
        >{program.code || "Imported"}</Button>
      ) : (
        <ImportButton
          stationCode={program.stationCode}
          dateTime={program.dateTime}
        />
      )}
    </CommonCard>
  )
}
