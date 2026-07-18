import { createContext } from "react"
import type { Channel } from "../types/channel"

export const ChannelContext = createContext<Channel[]>([])
