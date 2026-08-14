"use server"
import { revalidatePath } from "next/cache"
import type { Artist, ArtistProps, Unit, UnitProps } from "@/lib/types/artist"
import { type ApiResponseType, api } from "./api"

export const fetchArtists = async () => {
  const artists: Artist[] = await api(`artist`).then((res) => res.json())
  return artists
}

export const fetchArtist = async (id: number) => {
  const artist: Artist = await api(`artist/${id}`).then((res) => res.json())
  return artist
}

export const fetchUnits = async () => {
  const units = await api(`unit`).then((res) => res.json())
  return units as Unit[]
}

export const fetchUnit = async (id: number) => {
  const unit: Unit = await api(`unit/${id}`).then((res) => res.json())
  return unit
}

export const fetchUnitByCode = async (code: string) => {
  const unit: Unit = await api(`unit/${code}`).then((res) => res.json())
  return unit
}

export const fetchUnitOptions = async () => {
  const options = await api(`unit/options`).then((res) => res.json())
  return options
}

export async function createArtist(props: ArtistProps): Promise<ApiResponseType> {
  return await api(`artist`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({
      code: props.code,
      name: props.name,
      birthday: props.birthday,
      unitCode: props.unitCode,
      needFix: props.needFix,
      checked: props.checked,
      sortOrder: props.sortOrder,
    }),
  }).then(async (res) => {
    const { ok } = res
    const d = await res.json()
    if (ok) {
      revalidatePath("/artist")
      return { success: true }
    }
    return { success: false, message: d.message }
  })
}

export async function updateArtist(props: ArtistProps): Promise<ApiResponseType> {
  return await api(`artist/${props.id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({
      code: props.code,
      name: props.name,
      birthday: props.birthday,
      unitCode: props.unitCode,
      needFix: props.needFix,
      checked: props.checked,
      sortOrder: props.sortOrder,
    }),
  }).then(async (res) => {
    const d = await res.json()
    if (res.ok) {
      revalidatePath("/artist")
      return { success: true }
    }
    return { success: false, message: d.message }
  })
}

export async function deleteArtist(id: number): Promise<ApiResponseType> {
  return await api(`artist/${id}`, {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
  }).then(async (res) => {
    if (res.ok) {
      revalidatePath('/unit')
      revalidatePath('/artist')
      return { success: true }
    }
    return { success: false, message: "Delete failed." }
  })
}

export async function reorderArtists(unitCode: string, ids: number[]): Promise<ApiResponseType> {
  return await api(`artist/reorder/${unitCode}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify(ids),
  }).then(async (res) => {
    if (res.ok) {
      revalidatePath('/unit')
      revalidatePath('/artist')
      return { success: true }
    }
    return { success: false, message: "Reorder failed." }
  })
}

export async function createUnit(props: UnitProps): Promise<ApiResponseType> {
  return await api(`unit`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({ code: props.code, name: props.name, checked: props.checked, sortOrder: props.sortOrder }),
  }).then(async (res) => {
    const { ok } = res
    const d = await res.json()
    if (ok) {
      revalidatePath("/unit")
      return { success: true }
    }
    return { success: false, message: d.message }
  })
}

export async function updateUnit(props: UnitProps): Promise<ApiResponseType> {
  return await api(`unit/${props.id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({ code: props.code, name: props.name, checked: props.checked, sortOrder: props.sortOrder }),
  }).then(async (res) => {
    const d = await res.json()
    if (res.ok) {
      revalidatePath("/unit")
      revalidatePath("/artist")
      return { success: true }
    }
    return { success: false, message: d.message }
  })
}

export async function deleteUnit(id: number): Promise<ApiResponseType> {
  return await api(`unit/${id}`, {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
  }).then(async (res) => {
    if (res.ok) {
      revalidatePath("/unit")
      return { success: true }
    }
    return { success: false, message: "Delete failed." }
  })
}
