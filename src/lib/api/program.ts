'use server'
import { revalidatePath } from "next/cache"
import { Program, ProgramProps, SearchProgramProps } from "../types/program"
import { api, ApiResponseType } from "./api"

export const getPrograms = async (query: string) => {
  const programs = await api(`program${query}`, {
    method: "GET",
  }).then((res) => res.json())
  .catch((err) => {
    console.error(err)
    return []
  })
  return programs as Program[]
}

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

export async function updateProgramCode(id: number, code: string): Promise<ApiResponseType> {
  return await api(`program/${id}/${code}`, {
    method: "PUT",
    headers: {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
    },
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

export async function downloadProgram(date: string): Promise<ApiResponseType> {
  return await api(`fetch/${date}`).then(async (res) => {
    const { ok } = res
    const d = await res.json()
    if (ok) {
      revalidatePath('/program')
      return { success: true }
    }
    return { success: false, message: d.message }
  })
}

export async function fetchedDates(): Promise<ReadonlyArray<string>> {
  return await api(`fetched`).then(async (res) => {
    const { ok } = res
    const dates = await res.json()
    if (ok) {
      return dates
    }
    return []
  })
}

export async function scanProgram(): Promise<ApiResponseType> {
  return await api(`scan`).then(async (res) => {
    const { ok } = res
    const d = await res.json()
    if (ok) {
      revalidatePath('/program')
      return { success: true, message: `${d || 'No'} downloaded programs found` }
    }
    return { success: false, message: d.message }
  })
}

export async function searchPrograms(props: SearchProgramProps): Promise<ReadonlyArray<Program>> {
  if (!props.keyword || props.keyword.trim() === '') return []
  return await api(`program/search`, {
    method: "POST",
    headers: {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
    },
    body: JSON.stringify({
      keyword: props.keyword,
      filter: props.filter,
      area: props.area
    })
  }).then(async (res) => {
    const { ok } = res
    const programs = await res.json()
    if (ok) {
      return programs
    }
    return []
  })
}

export async function importSingleProgram(stationCode: string, dateTime: string): Promise<ApiResponseType> {
  return await api(`program/import`, {
    method: "POST",
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      stationCode: stationCode,
      dateTime: dateTime,
    })
  }).then(async () => {
    revalidatePath('/program')
    return { success: true }
  }).catch((err) => {
    return { success: false, message: err.message }
  })
}