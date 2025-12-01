import { WeatherData } from "../types/weather"

const API_KEY = '50b267be6c0538bf989c40cc79833797'
const BASE_URL = 'https://api.openweathermap.org/data/2.5/weather'

const MOCK_DATA: WeatherData = {
    name: 'Hà Nội (Demo)',
    main: { temp: 20, humidity: 75, feels_like: 32, pressure: 1012 },
    weather: [{ id: 800, main: 'Clear', description: 'Trời quang, hơi lạnh', icon: '01d' }],
    wind: { speed: 4 },
    sys: { country: 'VN', sunrise: 187634276, sunset: 392875 },
    dt: Date.now() / 1000
}

export const WeatherService = {
    getWeatherByCity: async (city: string): Promise<WeatherData> => {
        await new Promise((resolve) => setTimeout(resolve, 8000))
        if (!API_KEY) {
            console.warn('Chưa có api key, đang dùng dữ liệu mẫu')
            return MOCK_DATA
        }

        const response = await fetch(
            `${BASE_URL}?q=${city}&units=metric&lang=vi&appid=${API_KEY}`
        )

        if (!response.ok) {
            throw new Error('Không tìm thấy thành phố này')
        }

        return await response.json()
    }
}