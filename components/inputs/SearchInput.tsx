import { Search } from "lucide-react";
import { forwardRef } from "react";

type Props = React.InputHTMLAttributes<HTMLInputElement> & { label?: string };
const SearchInput = forwardRef<HTMLInputElement, Props>(function SearchInput(
  { className = "", label = "Search", ...props }, ref
) {
  return (
    <label className="relative block w-full" aria-label={label}>
      <Search className="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-neutral-400" />
      <input
        ref={ref}
        {...props}
        className={`w-full rounded-full border border-neutral-200 bg-neutral-100 py-3 pl-11 pr-4 text-[15px] outline-none ring-emerald-500 focus:bg-white focus:ring ${className}`}
      />
    </label>
  );
});
export default SearchInput;