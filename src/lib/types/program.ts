export type Program = {
  id: number,
  code: string | null,
  title: string,
  artists: string[],
  performers: string,
  stationCode: string,
  stationName: string,
  radioDate: string,
  dateTime: string,
  duration: number,
  artwork: string,
  description: string,
  info: string,
  url: string,
  tags: string[],
  templateCode: string | null,
  contentLength: number,
  downloaded: boolean,
}

export type ProgramProps = {
  id: number,
  code: string | null,
  title: string,
  artists: string[],
  stationCode: string,
  dateTime: string,
  duration: number,
  artwork: string,
  description: string,
  info: string,
  tags: string[],
}

export type SearchProgramProps = {
  keyword: string,
  filter: 'future' | 'past' | '',
  area: string,
}