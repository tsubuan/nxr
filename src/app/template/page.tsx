import { Suspense } from "react"
import Loading from "../_components/loading"
import TemplateListContainer from "./_containers/template-list"

export default async function Tempalte() {
  return (
    <>
      <Suspense fallback={<Loading />}>
        <TemplateListContainer />
      </Suspense>
    </>
  )
}