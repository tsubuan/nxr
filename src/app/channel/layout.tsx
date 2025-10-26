import React from "react"
import CommonLayout from "../_components/common-layout"
import NavHeader from "../_components/nav-header"

const ChannelLayout: React.FC<React.PropsWithChildren> = props => {
  return (
    <CommonLayout Header={<NavHeader />}>
      {props.children}
    </CommonLayout>
  )
}

export default ChannelLayout