type GenerateForecastGridProps = {
    longitude: number
    latitude: number
    cellSize: number
    gridSize: number
}

export function generateForecastGrid(props: GenerateForecastGridProps) {
    const points: { longitude: number, latitude: number }[] = []
    const side = parseInt((props.gridSize / 2).toString())
    const longitudeOffset = props.cellSize * side
    const latitudeOffset = props.cellSize * side

    const longitudeStart = props.longitude - longitudeOffset
    const latitudeStart = props.latitude - latitudeOffset / 2

    for (let i = 0; i < props.gridSize; i++) {
        for (let j = 0; j < props.gridSize; j++) {
            points.push({
                longitude: longitudeStart + i * props.cellSize,
                latitude: latitudeStart + j * props.cellSize / 2,
            })
        }
    }

    return points
}