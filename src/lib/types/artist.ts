export type Unit = {
  id: number,
  code: string,
  name: string,
  avatorUrl: string | null,
  profileUrl: string | null,
  checked: boolean,
  sortOrder: number,
  artists: Artist[],
}

export type UnitProps = {
  id: number,
  code: string,
  name: string,
  checked: boolean,
  sortOrder: number,
}

export type Artist = {
  id: number,
  code: string,
  name: string,
  unitCode: string,
  unitName: string,
  birthday: string | null,
  avatorUrl: string | null,
  profileUrl: string | null,
  needFix: boolean,
  checked: boolean,
  sortOrder: number,
}

export type ArtistProps = {
  id: number,
  code: string,
  name: string,
  unitCode: string,
  birthday: string | null,
  needFix: boolean,
  checked: boolean,
  sortOrder: number,
}