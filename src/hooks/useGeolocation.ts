'use client'

import { useEffect, useState } from "react";

export function useGeolocation() {
    const [coords, setCoords] = useState<GeolocationCoordinates | null>(null)

    useEffect(() => {
        navigator.geolocation.getCurrentPosition((success) => {
            setCoords(success.coords)
        });
    }, [])

    return { coords }
}