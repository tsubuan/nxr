import { parseAsString } from "nuqs"
import { createSearchParamsCache } from "nuqs/server"

export const searchParamsCache = createSearchParamsCache({
  fd: parseAsString,
  td: parseAsString,
  st: parseAsString,
  kw: parseAsString,
})
