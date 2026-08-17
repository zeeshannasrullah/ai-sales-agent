import { useState } from 'react'
import { products } from '../data/products'

function RecommendationEngine() {
  const [budget, setBudget] = useState(1200)

  const matches = products.filter((product) => product.price <= budget)

  return (
    <div className="recommendation-engine">
      <label htmlFor="budget-slider">Budget: ${budget}</label>
      <input
        id="budget-slider"
        type="range"
        min="500"
        max="2000"
        step="50"
        value={budget}
        onChange={(e) => setBudget(Number(e.target.value))}
      />

      <ul className="product-list">
        {matches.map((product) => (
          <li key={product.name}>
            <strong>{product.name}</strong> — ${product.price} — {product.category} — {product.rating}★
          </li>
        ))}
      </ul>
    </div>
  )
}

export default RecommendationEngine
