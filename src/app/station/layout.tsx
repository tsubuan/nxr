import CommonLayout from "../_components/common-layout"
import NavHeader from "../_components/nav-header"

const StationLayout: React.FC<React.PropsWithChildren> = props => {
  return (
    <CommonLayout
      Header={
        <NavHeader />
      }
    >
      {props.children}
    </CommonLayout>
  )
}

export default StationLayout