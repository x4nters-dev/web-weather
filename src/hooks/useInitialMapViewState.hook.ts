import { MapViewState } from "@deck.gl/core"
import { useEffect, useState } from "react"
import { useGeolocation } from "./useGeolocation"

export function useInitialMapViewState() {
    const [initialMapViewState, setInitialMapViewState] = useState<Partial<MapViewState>>({
        longitude: 0,
        latitude: 0,
        zoom: 5,
    })
    const { coords } = useGeolocation()

    useEffect(() => {
        if (!coords) return

        const { longitude, latitude } = coords

        setInitialMapViewState(prev => ({
            ...prev,
            longitude,
            latitude,
        }))
    }, [coords])

    return {
        initialMapViewState, setInitialMapViewState
    }
}