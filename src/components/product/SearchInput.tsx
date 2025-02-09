import { FaSearch as Search } from "react-icons/fa";

interface SearchInputProps {
    value: string;
    onChange: (value: string) => void;
}



export default function SearchInput({ value, onChange }: SearchInputProps) {
  return (
    <div className="relative mt-6">
      <input
        type="text"
        placeholder="Buscar productos..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full py-3 px-10 rounded-md border border-gray-200 focus:outline-none focus:border-azul-default focus:ring-1 focus:ring-azul-default"
      />
      <Search
        className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
        size={20}
      />
    </div>
  );
}
