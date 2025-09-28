'use server'
import { revalidatePath } from "next/cache"
import { Region, Station } from "../types/station"
import { api, ApiResponseType } from "./api"

export const fetchStations = async () => {
  const stations = await api(`station`).then((res) => res.json())
  return stations as Station[]
}

export const fetchRegions = async () => {
  const regions = await api(`region`).then((res) => res.json())
  return regions as Region[]
}

export async function fetchStationOptions() {
  const options = await api(`station/options`).then((res) => res.json())
  return options
}

export async function updateAreaChecked(id: number, checked: boolean): Promise<ApiResponseType> {
  return await api(`area/${id}/${checked}`, {
    method: "PUT",
    headers: {
      'Accept': 'application/json',
    },
  }).then(async (res) => {
    const { ok } = res
    const d = await res.json()
    if (ok) {
      return { success: true }
    }
    return { success: false, message: d.message }
  })
}

export async function updateRating(id: number, rating: number): Promise<ApiResponseType> {
  return await api(`station/${id}/${rating}`, {
    method: "PUT",
  }).then(async () => {
    revalidatePath('/station')
    return { success: true }
  }).catch(() => {
    return { success: false, message: 'Failed to update rating.' }
  })
}
