'use client'

import React from "react"
import { useRouter } from "next/navigation"
import { MantineSize, Modal } from "@mantine/core"

export default function CommonModal(props: {
  title: string,
  size?: number | MantineSize | string,
  children: React.ReactNode,
}) {
  const router = useRouter()

  return (
    <Modal
      opened
      onClose={router.back}
      size={props.size || 'lg'}
      title={props.title}
      withCloseButton={false}
    >
      {props.children}
    </Modal>
  )
}