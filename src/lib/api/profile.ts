'use server'
import { Profile } from "../types/profile"
import { api } from "./api"

export const getProfile = async (id: string) => {
  const profile = await api(`artist/profile/${id}`).then((res) => res.json())
  return profile as Profile | undefined
}