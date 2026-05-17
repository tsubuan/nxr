export type Profile = {
  id: string,
  url: string,
  nameJa: string,
  nameEn: string,
  avatarUrl: string,
  profileUrls: string[],
  details: Array<{
    key: string,
    value: string,
  }>,
  colorCode?: string,
}
