import { Suspense } from "react"
import { notFound } from "next/navigation"
import { fetchProgram } from "@/lib/api/program"
import ProgramDetail from "./_components/program-detail"
import Loading from "@/app/_components/loading"

export default async function DetailPage(props: {
    params: Promise<{ id: number }>
}) {
    const { id } = await props.params
    const program = await fetchProgram(id)
    if (!program) {
        notFound()
    }

    return (
        <Suspense fallback={<Loading />}>
            <ProgramDetail program={program} />
        </Suspense>
    )
}