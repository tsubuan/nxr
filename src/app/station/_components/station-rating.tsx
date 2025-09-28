import { useState } from "react"
import { Rating } from "@mantine/core"
import { updateRating } from "@/lib/api/station"

export default function StationRating(props: {
    id: number,
    rating: number,
}) {
    const { id, rating } = props
    const [value, setValue] = useState(rating)

    const setRating = async (rating: number) => {
        updateRating(id, rating).then((res) => {
            if (res.success) {
                setValue(rating)
            }
        })
    }

    return (
        <Rating size="lg" value={value} onChange={setRating} />
    )
}