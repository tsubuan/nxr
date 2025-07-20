import React from "react"
import CommonLayout from "../_components/common-layout"
import NavHeader from "../_components/nav-header"
import ReloadAll from "../_components/reload-all"

type TemplateLayoutProps = {
}

const TemplateLayout: React.FC<React.PropsWithChildren<TemplateLayoutProps>> = props => {
  return (
    <CommonLayout
      Header={
        <NavHeader
          rightSection={<ReloadAll />}
        />
      }
    >
      {props.children}
    </CommonLayout>
  )
}

export default TemplateLayout