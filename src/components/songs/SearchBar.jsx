import { LuSearch, LuX } from 'react-icons/lu';

export default function SearchBar({ value, onChange, placeholder = 'Search in English or తెలుగు…' }) {
  return (
    <div className="search" role="search">
      <LuSearch className="search__icon" aria-hidden="true" />
      <input
        className="search__input"
        type="search"
        inputMode="search"
        enterKeyHint="search"
        autoComplete="off"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        aria-label="Search songs"
      />
      {value && (
        <button type="button" className="search__clear" onClick={() => onChange('')} aria-label="Clear search">
          <LuX aria-hidden="true" />
        </button>
      )}
    </div>
  );
}
