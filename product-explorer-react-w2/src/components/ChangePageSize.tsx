import type { ChangePageSizeProps } from "../types";

function ChangePageSize({
  itemsPerPage,
  setItemsPerPage,
}: ChangePageSizeProps) {
  return (
    <div className="flex flex-col gap-1.75">
      <label htmlFor="itemsPerPage" className="text-sm font-bold">
        Products per Page:
      </label>

      <select
        id="itemsPerPage"
        value={itemsPerPage}
        onChange={(e) => setItemsPerPage(Number(e.target.value))}
        className="w-full p-2.5 border text-dark rounded-[5px] bg-white"
      >
        <option value={6}>6</option>
        <option value={9}>9</option>
        <option value={12}>12</option>
        <option value={18}>18</option>
        <option value={24}>24</option>
        <option value={36}>36</option>
        <option value={48}>48</option>
      </select>
    </div>
  );
}

export default ChangePageSize;
