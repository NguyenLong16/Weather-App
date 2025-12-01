import { Droplets, MapPin, Sun, Thermometer, Wind } from "lucide-react";
import { WeatherData } from "../types/weather";
import { formatDate, WeatherIcon } from "./WeatherIcon";

interface WeatherInfoProps {
    data: WeatherData;
}

const WeatherInfo: React.FC<WeatherInfoProps> = ({ data }) => {
    return (
        <>
            <div className="text-center animate-fade-in text-white">
                <div className="mb-6 ">
                    <h2 className="text-3xl font-bold flex items-center justify-center gap-2 drop-shadow-md">
                        <MapPin className="w-6 h-6" /> {data.name}, {data.sys.country}
                    </h2>
                    <p className="text-white/90 mt-1 capitalize font-medium">{formatDate(data.dt)}</p>
                </div>

                <div className="flex flex-col items-center justify-center mb-8">
                    <div className="mb-2">
                        {WeatherIcon(data.weather[0].id)}
                    </div>
                    <h1 className="text-8xl font-bold tracking-tighter drop-shadow-xl">
                        {Math.round(data.main.temp)}°
                    </h1>
                    <p className="text-xl capitalize font-medium mt-2 bg-white/20 px-4 py-1 rounded-full backdrop-blur-md shadow-sm">
                        {data.weather[0].description}
                    </p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <DetailItem icon={<Droplets className="text-blue-300" />} label="Độ ẩm" value={`${data.main.humidity}%`} />
                    <DetailItem icon={<Wind className="text-green-300" />} label="Gió" value={`${data.wind.speed} m/s`} />
                    <DetailItem icon={<Thermometer className="text-red-300" />} label="Cảm giác" value={`${Math.round(data.main.feels_like)}°`} />
                    <DetailItem icon={<Sun className="text-orange-300" />} label="Áp suất" value={`${data.main.pressure} hPa`} />
                </div>
            </div>
        </>
    )
}

const DetailItem = ({ icon, label, value }: { icon: any, label: string, value: string }) => (
    <div className="bg-white/10 p-4 rounded-2xl flex items-center gap-3 hover:bg-white/20 transition backdrop-blur-md border border-white/10 shadow-lg">
        <div className="w-8 h-8">{icon}</div>
        <div className="text-left">
            <p className="text-xs text-white/70 uppercase tracking-wider">{label}</p>
            <p className="text-lg font-bold">{value}</p>
        </div>
    </div>
);

export default WeatherInfo