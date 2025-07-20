'use server'

const API_URL='http://kona.local:8080/api'

export type ApiResponseType = {
  success: boolean,
  message?: string,
}

export const api = async (input: string, init?: RequestInit) => {
  return fetch(`${API_URL}/${input}`, init)
}
