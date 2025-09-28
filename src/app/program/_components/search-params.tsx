import { createLoader, parseAsString } from "nuqs/server"

export const programSearchParams = {
  fd: parseAsString,
  td: parseAsString,
  st: parseAsString,
  kw: parseAsString
}

export const loadSearchParams = createLoader(programSearchParams)
