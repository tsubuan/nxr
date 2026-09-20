export type EventColor = "blue" | "green" | "yellow" | "red" | "gray"

export type Schedule = {
  id: number
  title: string
  start: Date
  end: Date
  color: EventColor
  payload?: {
    code: string
    artists: string[]
    description: string
  }
}
