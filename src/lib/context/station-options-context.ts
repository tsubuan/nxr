import type { ComboboxData } from "@mantine/core"
import { createContext } from "react"

export const StationOptionsContext = createContext<ComboboxData>([])
