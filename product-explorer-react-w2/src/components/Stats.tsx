import type { StatsProp } from "../types";

function Stats({ totalProduct, shownProduct }: StatsProp) {
  return (
    <section className="grid grid-cols-1 sm:grid-cols-2 gap-4 my-5">
      <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm text-center flex flex-col items-center justify-center gap-1">
        <p className="text-sm font-medium text-gray-500">Total Products</p>
        <h2 className="text-3xl font-bold text-gray-900" id="total-products">
          {totalProduct}
        </h2>         
      </div>

      <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm text-center flex flex-col items-center justify-center gap-1">
        <p className="text-sm font-medium text-gray-500">Shown Products</p>
        <h2 className="text-3xl font-bold text-gray-900" id="shownProduct">
          {shownProduct}
        </h2>
      </div>
    </section>
  );
}

export default Stats;