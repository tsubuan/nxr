import type React from "react"
import CommonLayout from "../_components/common-layout"
import NavHeader from "../_components/nav-header"

export default function ScheduleLayout({ children }: { children: React.ReactNode }) {
  return <CommonLayout Header={<NavHeader />}>{children}</CommonLayout>
}
