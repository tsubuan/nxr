'use client'
import React from "react"
import { Channel } from "@/lib/types/channel"
import ChannelCard from "./channel-card"

export default function ChannelItem({
  channel,
}: {
  channel: Channel,
}) {
  return (
    <ChannelCard channel={channel} />
  )
}