'use server'
import { revalidatePath } from "next/cache"
import { Program, ProgramProps } from "../types/program"
import { api, ApiResponseType } from "./api"

export const fetchPrograms = async () => {
  const programs = await api(`program`).then((res) => res.json())
  return programs as Program[]
}

export const fetchProgramsToday = async () => {
  const programs = await api(`program/today`).then((res) => res.json())
  return programs as Program[]
}

export const fetchProgram = async (id: number) => {
  const program = await api(`program/${id}`).then((res) => res.json())
  return program as Program
}

export const scanProgram = async () => {
  const programs = await api(`program/scan`).then((res) => res.json())
  return programs as Program[]
}

export async function deleteProgram(id: number): Promise<ApiResponseType> {
  return await api(`program/${id}`, {
    method: "DELETE",
    headers: {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
    },
  }).then(async (res) => {
    if (res.ok) {
      revalidatePath('/program')
      return { success: true }
    }
    return { success: false, message: 'Delete failed.' }
  })
}

export async function updateProgram(props: ProgramProps): Promise<ApiResponseType> {
  return await api(`program/${props.id}`, {
    method: "PUT",
    headers: {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
    },
    body: JSON.stringify({
      code: props.code,
      stationCode: props.stationCode,
      title: props.title,
      artists: props.artists,
      dateTime: props.dateTime,
      duration: props.duration,
      artwork: props.artwork,
      description: props.description,
      info: props.info,
    })
  }).then(async (res) => {
    const { ok } = res
    const d = await res.json()
    if (ok) {
      revalidatePath('/program')
      return { success: true }
    }
    return { success: false, message: d.message }
  })
}

export async function createProgram(props: ProgramProps): Promise<ApiResponseType> {
  return await api(`program`, {
    method: "POST",
    headers: {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
    },
    body: JSON.stringify({
      code: props.code,
      stationCode: props.stationCode,
      title: props.title,
      artists: props.artists,
      dateTime: props.dateTime,
      duration: props.duration,
      artwork: props.artwork,
      description: props.description,
      info: props.info,
      radikoId: props.radikoId,
    })
  }).then(async (res) => {
    const { ok } = res
    const d = await res.json()
    if (ok) {
      revalidatePath('/program')
      revalidatePath('/radiko')
      return { success: true }
    }
    return { success: false, message: d.message }
  })
}

export const reloadPrograms = async () => {
  revalidatePath('/program')
}