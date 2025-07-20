import CommonLayout from "../_components/common-layout"
import NavHeader from "../_components/nav-header"
import ReloadAll from "../_components/reload-all"

type StationLayoutProps = {
}

const StationLayout: React.FC<React.PropsWithChildren<StationLayoutProps>> = props => {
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

export default StationLayout