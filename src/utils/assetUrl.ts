/** Prefixes a file from `public/` with the base path the site is served from. */
export function assetUrl(path: string) {
  return `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`
}
