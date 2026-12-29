import type { ClearFilterProps } from "../types";

function ClearFilter({ onClearFilter }: ClearFilterProps) {
  return (
    <button
      type="button"
      aria-label="Clear Filters"
      onClick={onClearFilter}
      className="w-full md:w-auto self-end px-3 py-2.5 rounded-lg border text-dark text-sm cursor-pointer"
    >
      Clear Filters
    </button>
  );
}

export default ClearFilter;
