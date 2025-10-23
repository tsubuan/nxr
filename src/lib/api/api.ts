'use server'

const API_URL=process.env.API_URL || 'http://localhost:18080/api'

export type ApiResponseType = {
  success: boolean,
  message?: string,
}

export const api = async (input: string, init?: RequestInit) => {
  return fetch(`${API_URL}/${input}`, init)
}
