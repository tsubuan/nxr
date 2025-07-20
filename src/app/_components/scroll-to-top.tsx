'use client'

import { ActionIcon, Affix, Transition } from "@mantine/core"
import { useWindowScroll } from "@mantine/hooks"
import { IconArrowBarToUp } from "@tabler/icons-react"

export default function ScrollToTop() {
  const [scroll, scrollTo] = useWindowScroll()

  return (
    <Affix position={{ bottom: 20, right: 20 }}>
      <Transition transition={'slide-up'} mounted={scroll.y > 0}>
        {(transitionStyles) => (
          <ActionIcon
            size={'xl'}
            radius={'xl'}
            style={transitionStyles}
            onClick={() => scrollTo({ y: 0})}
          >
            <IconArrowBarToUp size={24} />
          </ActionIcon>
        )}
      </Transition>
    </Affix>
  )
}