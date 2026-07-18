"use server"
import { revalidatePath } from "next/cache"
import type { Channel, ChannelProps } from "../types/channel"
import { type ApiResponseType, api } from "./api"

export const fetchChannels = async () => {
  const channels: Channel[] = await api("channel").then((res) => res.json())
  return channels
}

export const fetchChannel = async (id: number) => {
  return (await api(`channel/${id}`).then((res) => res.json())) as Channel
}

export const reloadChannels = async () => {
  revalidatePath("/channel")
}

export async function createChannel(props: ChannelProps): Promise<ApiResponseType> {
  return await api("channel", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({
      code: props.code,
      title: props.title,
      link: props.link,
      artwork: props.artwork,
      description: props.description,
      feedPeriod: props.feedPeriod,
    }),
  }).then(async (res) => {
    const { ok } = res
    const d = await res.json()
    if (ok) {
      revalidatePath("/channel")
      return { success: true }
    }
    return { success: false, message: d.message }
  })
}

export async function updateChannel(props: ChannelProps): Promise<ApiResponseType> {
  return await api(`channel/${props.id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({
      code: props.code,
      title: props.title,
      link: props.link,
      artwork: props.artwork,
      description: props.description,
      feedPeriod: props.feedPeriod,
    }),
  }).then(async (res) => {
    const { ok } = res
    const d = await res.json()
    if (ok) {
      revalidatePath("/channel")
      return { success: true }
    }
    return { success: false, message: d.message }
  })
}

export async function deleteChannel(id: number): Promise<ApiResponseType> {
  return await api(`channel/${id}`, {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
  }).then(async (res) => {
    if (res.ok) {
      revalidatePath("/channel")
      return { success: true }
    }
    return { success: false, message: "Delete failed." }
  })
}
