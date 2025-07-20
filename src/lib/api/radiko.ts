'use server'
import { revalidatePath } from "next/cache"
import { Radiko, RadikoProps } from "../types/radiko"
import { api, ApiResponseType } from "./api"

export const fetchRadikos = async () => {
  const radikos = await api(`radiko`).then((res) => res.json())
  return radikos as Radiko[]
}

export const fetchRadikosToday = async () => {
  const radikos = await api(`radiko/today`).then((res) => res.json())
  return radikos as Radiko[]
}

export const fetchRadiko = async (id: number) => {
  const radiko = await api(`radiko/${id}`).then((res) => res.json())
  return radiko as Radiko
}

export const autoImport = async () => {
  return await api(`radiko/import`).then((res) => res.json())
}

export const downloadRadiko = async (date: string) => {
  return await api(`radiko/fetch/${date}`).then((res) => res.json())
}

export async function deleteRadiko(id: number): Promise<ApiResponseType> {
  return await api(`radiko/${id}`, {
    method: "DELETE",
    headers: {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
    },
  }).then(async (res) => {
    if (res.ok) {
      revalidatePath('/radiko')
      return { success: true }
    }
    return { success: false, message: 'Delete failed.' }
  })
}

export async function updateRadiko(props: RadikoProps): Promise<ApiResponseType> {
  return await api(`radiko/${props.id}`, {
    method: "PUT",
    headers: {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
    },
    body: JSON.stringify({
      title: props.title,
      artists: props.artists,
      stationCode: props.stationCode,
      dateTime: props.dateTime,
      duration: props.duration,
      url: props.url,
      artwork: props.artwork,
      description: props.description,
      info: props.info,
      tags: props.tags,
    })
  }).then(async (res) => {
    const { ok } = res
    const d = await res.json()
    if (ok) {
      revalidatePath('/radiko')
      return { success: true }
    }
    return { success: false, message: d.message }
  })
}

export const reloadRadiko = async () => {
  revalidatePath('/radiko')
}
