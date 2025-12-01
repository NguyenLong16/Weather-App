import { useCallback, useEffect, useState } from "react"
import { WeatherData } from "../types/weather"
import { WeatherService } from "../services/weather.service"

const useWeather = () => {
    const [weather, setWeather] = useState<WeatherData | null>(null)
    const [loading, setLoading] = useState<boolean>(false)
    const [error, setError] = useState<string | null>(null)

    const fetchWeather = useCallback(async (city: string) => {
        setLoading(true)
        setError(null)
        try {
            const data = await WeatherService.getWeatherByCity(city)
            setWeather(data)
        } catch (error: any) {
            setError(error.message || "Đã có lỗi xảy ra");
            setWeather(null);
        } finally {
            setLoading(false)
        }
    }, [])

    useEffect(() => {
        fetchWeather("Hanoi")
    }, [fetchWeather])

    return { weather, loading, error, fetchWeather }
}



export default useWeather