"use client"

import { FaSearch } from "react-icons/fa"


interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
}

export default function SearchBar({ onChange, value }: SearchBarProps) {
  
  
  
  return (
    <div className="w-full flex items-center justify-center">
      <div className="relative w-full max-w-2xl mx-auto px-4">
        <input
          type="text"
          placeholder="Buscar productos..."
          value={value}
          className="w-full py-3 px-4 pr-12 rounded-full border border-gray-200 focus:outline-none focus:border-azul-default focus:ring-1 focus:ring-azul-default"
          onChange={(e) => onChange(e.target.value)}
        />
        <button
          className="absolute right-7 top-1/2 -translate-y-1/2 p-2 text-azul-default hover:text-azul-light transition-colors duration-200"
        >
          <div className="bg-gray-100 rounded-full p-2">
            <FaSearch className="w-5 h-5" />
          </div>
        </button>
      </div>
    </div>
  );
}
