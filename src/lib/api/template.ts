'use server'
import { revalidatePath } from "next/cache"
import { api, ApiResponseType } from "./api"
import { Template, TemplateProps } from "../types/template"

export const fetchTemplates = async () => {
  const templates = await api(`template`).then((res) => res.json())
  return templates as Template[]
}

export const fetchTemplate = async (id: number) => {
  const template = await api(`template/${id}`).then((res) => res.json())
  return template as Template
}

export async function deleteTemplate(id: number): Promise<ApiResponseType> {
  return await api(`template/${id}`, {
    method: "DELETE",
    headers: {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
    },
  }).then(async (res) => {
    if (res.ok) {
      revalidatePath('/template')
      return { success: true }
    }
    return { success: false, message: 'Delete failed.' }
  })
}

export async function updateTemplate(props: TemplateProps): Promise<ApiResponseType> {
  return await api(`template/${props.id}`, {
    method: "PUT",
    headers: {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
    },
    body: JSON.stringify({
      code: props.code,
      title: props.title,
      titlePattern: props.titlePattern,
      artists: props.artists,
      artwork: props.artwork,
      dayOfWeek: props.dayOfWeek,
      startTime: props.startTime,
      autoImport: props.autoImport,
      stationCode: props.stationCode,
    })
  }).then(async (res) => {
    const { ok } = res
    const d = await res.json()
    if (ok) {
      revalidatePath('/template')
      return { success: true }
    }
    return { success: false, message: d.message }
  })
}

export async function createTemplate(props: TemplateProps): Promise<ApiResponseType> {
  return await api(`template`, {
    method: "POST",
    headers: {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
    },
    body: JSON.stringify({
      code: props.code,
      title: props.title,
      titlePattern: props.titlePattern,
      artists: props.artists,
      artwork: props.artwork,
      dayOfWeek: props.dayOfWeek,
      startTime: props.startTime,
      autoImport: props.autoImport,
      stationCode: props.stationCode,
    })
  }).then(async (res) => {
    const { ok } = res
    const d = await res.json()
    if (ok) {
      revalidatePath('/template')
      revalidatePath('/program')
      return { success: true }
    }
    return { success: false, message: d.message }
  })
}
