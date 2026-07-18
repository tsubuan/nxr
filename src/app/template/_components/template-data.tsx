import { Box, Text } from "@mantine/core"
import type { IconSun } from "@tabler/icons-react"
import type React from "react"
import classes from "./template-data.module.css"

interface TemplateDataProps extends Omit<React.ComponentPropsWithoutRef<"div">, "title"> {
  icon: typeof IconSun
  title: string
  description: string
}

export default function TemplateData({ icon: Icon, title, description, ...others }: TemplateDataProps) {
  return (
    <div className={classes.wrapper} {...others}>
      <Box mr="md">
        <Icon size={24} stroke={1.5} />
      </Box>

      <div>
        <Text size="sm" className={classes.title}>
          {title}
        </Text>
        <Text className={classes.description}>{description || "-"}</Text>
      </div>
    </div>
  )
}
