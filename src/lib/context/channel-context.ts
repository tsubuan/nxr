import { createContext } from "react"
import { Channel } from "../types/channel"

export const ChannelContext = createContext<Channel[]>([])
