
type birdAppearance = {
    size: string,
    color: Array<string>,
}

export type Bird = {
    commonName: string,
    scientificName: string
    id: string,
    description: string
    habitat: string,
    appearance: birdAppearance,
    photos: Array<string>,
}