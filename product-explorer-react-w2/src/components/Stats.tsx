import type { StatsProp } from "../types"

function Stats({totalProduct, shownProduct}: StatsProp) {
  return (
    <>
        <section className="stats">
            <div className="stats-card">
                <h2>Total Products</h2>
                <p id="total-products">{totalProduct}</p>
            </div>
            <div className="stats-card">
                <h2>Shown Products</h2>
                <p id="shownProduct">{shownProduct}</p>
            </div>
        </section>
    </>
  )
}

export default Stats