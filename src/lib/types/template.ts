export const DayOfWeeks = ['SUNDAY', 'MONDAY', 'TUESDAY', 'WEDNSDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY'] as const

export type DayOfWeek = typeof DayOfWeeks[number]

export type Template = {
  id: number,
  code: string,
  title: string,
  titlePattern: string,
  artists: string[],
  artwork: string,
  dayOfWeek: DayOfWeek | null
  startTime: string,
  stationCode: string,
  stationName: string,
  autoImport: boolean,
}

export type TemplateProps = {
  id: number,
  code: string,
  title: string,
  titlePattern: string,
  artists: string[],
  artwork: string,
  dayOfWeek: DayOfWeek | null
  startTime: string,
  stationCode: string,
  autoImport: boolean,
}
