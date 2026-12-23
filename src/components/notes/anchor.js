// The id a live block gets, so the top of a topic can link down to it.
export const anchor = (title) => `do-${title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`
