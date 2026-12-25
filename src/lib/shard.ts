// Stories are split over a few files, so opening one does not download them all.
export const SHARDS = 16
export const shardOf = (id: string) => { let n = 0; for (let i = 0; i < id.length; i++) n = (n * 31 + id.charCodeAt(i)) % 65521; return n % SHARDS }
