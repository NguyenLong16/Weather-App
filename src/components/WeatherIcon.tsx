import { Cloud, CloudLightning, CloudRain, CloudSnow, Sun } from "lucide-react";

export const WeatherIcon = (weatherId: number) => {

    const className = 'w-20 h-20 drop-shadow-lg animate-bounce-slow'
    if (weatherId >= 200 && weatherId < 300) return <CloudLightning className={`${className} text-yellow-400`} />;
    if (weatherId >= 300 && weatherId < 600) return <CloudRain className={`${className} text-blue-400`} />;
    if (weatherId >= 600 && weatherId < 700) return <CloudSnow className={`${className} text-white`} />;
    if (weatherId >= 700 && weatherId < 800) return <Cloud className={`${className} text-gray-300`} />;
    if (weatherId === 800) return <Sun className={`${className} text-orange-400`} />;
    return <Cloud className={`${className} text-gray-300`} />;

}

export const formatDate = (timestamp: number) => {
    return new Date(timestamp * 1000).toLocaleDateString('vi-VN', {
        weekday: 'long',
        day: 'numeric',
        month: 'long'
    })
}

