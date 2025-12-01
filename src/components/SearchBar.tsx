import { Loader2, Search } from "lucide-react";
import { useState } from "react";

interface SearchBarProps {
    onSearch: (city: string) => void;
    isLoading: boolean;
}

const SearchBar: React.FC<SearchBarProps> = ({ onSearch, isLoading }) => {
    const [input, setInput] = useState<string>('')
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        if (input.trim()) {
            onSearch(input)
            setInput('')
        }
    }

    return (
        <form onSubmit={handleSubmit} className="relative flex items-center mb-6">
            <input
                type="text"
                placeholder="Nhập tên thành phố..."
                className="w-full bg-white/20 border border-white/30 rounded-full py-3 px-5 pl-12 text-white placeholder-white/70 outline-none focus:ring-2 focus:ring-white/50 transition backdrop-blur-sm"
                value={input}
                onChange={(e) => setInput(e.target.value)}
            />
            <Search className="absolute left-4 w-5 h-5 text-white/70" />
            <button
                type="submit"
                className="absolute right-2 bg-white/20 hover:bg-white/30 p-2 rounded-full transition disabled:opacity-50"
                disabled={isLoading}
            >
                {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Search className="w-4 h-4" />}
            </button>
        </form>
    );
}

export default SearchBar