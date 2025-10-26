export type Station = {
  id: number,
  code: string,
  name: string,
  asciiName: string,
  logo: string,
  banner: string,
  link: string,
  rating: number,
}

export type Area = {
  id: number,
  code: string,
  name: string,
  checked: boolean,
  stations: Station[],
}

export type Region = {
  id: number,
  code: string,
  name: string,
  shortName: string,
  areas: Area[],
}
