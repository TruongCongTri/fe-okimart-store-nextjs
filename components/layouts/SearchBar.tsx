"use client";
import { ChevronLeft } from "lucide-react";
import SearchInput from "../inputs/SearchInput";

export default function SearchBar() {
  return (
    <header className="sticky top-0 z-40 border-b border-neutral-100 bg-white/95 px-4 pb-2 pt-3 backdrop-blur supports-[backdrop-filter]:bg-white/60">
      <div className="mx-auto flex w-full max-w-[420px] items-center gap-2">
        <button
          aria-label="Go back"
          className="grid h-9 w-9 place-items-center rounded-full hover:bg-neutral-100"
          onClick={() => history.back()}
        >
          <ChevronLeft className="h-6 w-6" />
        </button>
          <div className="relative flex-1">
            <SearchInput placeholder="Search Oki Mart" />
          </div>
      </div>
    </header>
  );
}
