import { Grid, GridCol, Group } from "@mantine/core"
import CommonCard, { CommonCardProps } from "./common-card"

interface CommonCardWithEditButtonsProps extends CommonCardProps {
  editButton?: React.ReactNode,
  deleteButton?: React.ReactNode,
}

export default function CommonCardWithEditButtons({
  children,
  editButton,
  deleteButton,
  ...props
}: CommonCardWithEditButtonsProps) {
  return (
    <CommonCard {...props}>
      <Grid align={'center'} mx={1}>
        <GridCol span={'auto'}>
          {children}
        </GridCol>
        <GridCol span={3}>
          <Group justify={'flex-end'} gap={4}>
            {editButton}
            {deleteButton}
          </Group>
        </GridCol>
      </Grid>
    </CommonCard>
  )
}