import CommonLayout from "../_components/common-layout"
import NavHeader from "../_components/nav-header"

export default function SearchLayout(props: {
  children: React.ReactNode,
}) {
  return (
    <CommonLayout
      Header={<NavHeader />}
    >
      {props.children}
    </CommonLayout>
  )
}