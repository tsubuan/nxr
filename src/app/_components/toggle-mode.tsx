import { ActionIcon, useComputedColorScheme, useMantineColorScheme } from "@mantine/core"
import { IconMoon, IconSun } from "@tabler/icons-react"

export default function ToggleMode() {
  const { setColorScheme } = useMantineColorScheme()
  const computedColorScheme = useComputedColorScheme('light', { getInitialValueInEffect: true })

  return (
    <ActionIcon
      onClick={() => setColorScheme(computedColorScheme === 'light' ? 'dark' : 'light')}
      variant={'default'}
      size="md"
    >
      <IconSun display={computedColorScheme === 'dark' ? 'block' : 'none'} />
      <IconMoon display={ computedColorScheme === 'light' ? 'block' : 'none' } />
    </ActionIcon>
  )
}