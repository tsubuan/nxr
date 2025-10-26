import React from "react"
import CommonLayout from "../_components/common-layout"
import NavHeader from "../_components/nav-header"

export default function ArtistLayout(props: {
  children: React.ReactNode,
}) {
  return (
    <CommonLayout Header={<NavHeader />}>
      {props.children}
    </CommonLayout>
  )
}
