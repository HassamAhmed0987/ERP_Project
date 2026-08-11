import { Search } from "lucide-react";

function SearchBar({ value, onChange, placeholder = "Search customers..." }) {
  return (
    <div className="relative w-full max-w-md">
      <Search
        size={18}
        className="absolute left-3 top-1/2 -translate-y-1/2 text-blue-500"
      />

      <input
        type="text"
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="
          w-full
          rounded-xl
          border border-blue-100
          bg-white
          py-2.5
          pl-10
          pr-4
          text-sm
          text-slate-700
          placeholder:text-slate-400
          outline-none
          shadow-sm
          transition
          focus:border-blue-500
          focus:ring-4
          focus:ring-blue-50
        "
      />
    </div>
  );
}

export default SearchBar;