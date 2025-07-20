import Loading from "@/app/_components/loading"
import { Suspense } from "react"
import ProgramDetailContainer from "./_containers/detail/container"

export default async function DetailPage({
    params,
}: {
    params: Promise<{ id: number }>
}) {
    const { id } = await params
    return (
        <Suspense fallback={<Loading />}>
            <ProgramDetailContainer id={id} />
        </Suspense>
    )
}