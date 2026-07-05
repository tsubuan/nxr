'use server'
import { revalidatePath } from "next/cache"
import { Profile } from "../types/profile"
import { api, ApiResponseType } from "./api"

export const getProfile = async (id: number) => {
  const profile = await api(`profile/${id}`).then((res) => res.json())
  return profile as Profile | undefined
}

export const updateProfile = async (id: number): Promise<ApiResponseType> => {
  return await api(`profile/${id}/update`)
    .then(async (res) => {
      if (res.ok) {
        revalidatePath('/profile')
        return { success: true }
      }
      return { success: false, message: 'Update failed.' }
    })
}