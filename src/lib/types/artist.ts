export type Unit = {
  id: number,
  code: string,
  name: string,
  checked: boolean,
  sortOrder: number,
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
  name: string,
  birthday: string | null,
  unitCode: string,
  unitName: string,
  needFix: boolean,
  checked: boolean,
  sortOrder: number,
}

export type ArtistProps = {
  id: number,
  name: string,
  birthday: string | null,
  unitCode: string,
  needFix: boolean,
  checked: boolean,
  sortOrder: number,
}