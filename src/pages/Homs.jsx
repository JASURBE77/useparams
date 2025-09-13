
import React, { useEffect, useState } from "react"

const Homs = ({ onSelectProduct }) => {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const getProducts = async () => {
      try {
        const res = await fetch("https://dummyjson.com/products")
        const data = await res.json()
        setProducts(data.products)
      } catch (err) {
        setError("Xatolik yuz berdi!")
      } finally {
        setLoading(false)
      }
    }

    getProducts()
  }, [])

  if (loading) return <p className="text-center mt-5">Yuklanmoqda...</p>
  if (error) return <p className="text-center mt-5 text-red-500">{error}</p>

  return (
    <div className="grid gap-6 p-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
      {products.map((product) => (
        <div
          key={product.id}
          onClick={() => onSelectProduct(product.id)}
          className="bg-white border rounded-xl shadow-md p-4 cursor-pointer hover:scale-105 transition-transform"
        >
          {/* Rasm */}
          <img
            src={product.thumbnail}
            alt={product.title}
            className="w-full h-48 object-cover rounded-lg"
          />

          {/* Rating */}
          <div className="flex items-center text-yellow-500 mt-3 text-sm">
            {Array.from({ length: 5 }, (_, i) => (
              <span key={i}>
                {i < Math.round(product.rating) ? "★" : "☆"}
              </span>
            ))}
            <span className="ml-2 text-gray-600 text-xs">
              ({product.stock})
            </span>
          </div>

          {/* Title */}
          <h4 className="mt-2 text-gray-800 font-semibold text-sm">
            {product.title.length > 35
              ? product.title.slice(0, 35) + "..."
              : product.title}
          </h4>

          {/* Price */}
          <p className="mt-1 text-blue-600 font-bold text-lg">
            ${product.price}
          </p>
        </div>
      ))}
    </div>
  )
}

export default Homs
