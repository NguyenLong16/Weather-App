import SearchBar from "./components/SearchBar";
import WeatherInfo from "./components/WeatherInfo";
import useWeather from "./hooks/useWeather";

function App() {
  const { weather, loading, error, fetchWeather } = useWeather()
  return (
    <div className="min-h-green bg-gradient-to-br from-indigo-500 via-purple-500 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white/10 backdrop-blur-xl border border-white-/20 rounded-3xl shadow-2xl p-6 relative overflow-hidden">
        <h1 className="text-center text-white text-lg font-bold mb-4 opacity-80 tracking-widest ">
          WEATHER APP
        </h1>

        <SearchBar onSearch={fetchWeather} isLoading={loading} />

        {error && (
          <div className="bg-red-500/80 text-white p-3 rounded-xl mb-4 text-center text-sm shadow-lg animate-pulse">
            {error}
          </div>
        )}

        {weather ? (
          <WeatherInfo data={weather} />
        ) : (
          !loading && error && (
            <div className="text-center text-white/60 py-10">
              Nhập tên thành phố để xem thời tiết
            </div>
          )
        )}

        <div className="fixed bottom-4 text-xs text-white/40 font-mono">
          Clean Architecture Demo
        </div>
      </div>
    </div>

  )
}

export default App;
