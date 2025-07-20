import React from "react"
import CommonLayout from "../_components/common-layout"
import NavHeader from "../_components/nav-header"

type DashboardLayoutProps = {

}

const DashboardLayout: React.FC<React.PropsWithChildren<DashboardLayoutProps>> = props => {
  return (
    <CommonLayout
      Header={<NavHeader />}
    >
      {props.children}
    </CommonLayout>
  )
}

export default DashboardLayout