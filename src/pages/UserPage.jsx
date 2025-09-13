import React, { useEffect, useState } from "react"

const UserPage = ({ id, onBack }) => {
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const getProduct = async () => {
      try {
        const res = await fetch(`https://dummyjson.com/products/${id}`)
        const data = await res.json()
        setProduct(data)
      } catch (err) {
        console.error("Xatolik:", err)
      } finally {
        setLoading(false)
      }
    }

    getProduct()
  }, [id])

  if (loading) return <p className="text-center mt-5">Yuklanmoqda...</p>
  if (!product) return <p className="text-center mt-5 text-red-500">Ma’lumot topilmadi</p>

  return (
    <div className="p-6">
      <button
        onClick={onBack}
        className="mb-5 px-4 py-2 bg-gray-200 rounded-lg hover:bg-gray-300"
      >
         Orqaga
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">

        <div>
          <img
            src={product.thumbnail}
            alt={product.title}
            className="w-full h-[400px] object-contain rounded-lg border"
          />

          {/* Thumbnail rasmlar */}
          <div className="flex gap-3 mt-4 overflow-x-auto">
            {product.images?.map((img, i) => (
              <img
                key={i}
                src={img}
                alt="thumb"
                className="w-20 h-20 object-cover rounded-lg border hover:border-blue-500 cursor-pointer"
              />
            ))}
          </div>
        </div>
        <div>
          <h2 className="text-2xl font-semibold text-gray-800">
            {product.title}
          </h2>
          <p className="text-gray-600 mt-2">{product.description}</p>

          {/* Rating */}
          <div className="flex items-center text-yellow-500 mt-3">
            {Array.from({ length: 5 }, (_, i) => (
              <span key={i}>
                {i < Math.round(product.rating) ? "★" : "☆"}
              </span>
            ))}
            <span className="ml-2 text-gray-500 text-sm">
              {product.rating} Star Rating
            </span>
          </div>

          {/* Price */}
          <div className="mt-4">
            <span className="text-3xl font-bold text-blue-600">
              ${product.price}
            </span>
            {product.discountPercentage && (
              <span className="ml-3 text-gray-400 line-through text-lg">
                ${(product.price + (product.price * product.discountPercentage) / 100).toFixed(2)}
              </span>
            )}
            {product.discountPercentage && (
              <span className="ml-2 text-green-600 font-semibold">
                {product.discountPercentage}% OFF
              </span>
            )}
          </div>

          {/* Availability */}
          <p className="mt-3">
            <span className="font-semibold">Availability:</span>{" "}
            <span className="text-green-600">In Stock</span>
          </p>
          <p className="mt-1">
            <span className="font-semibold">Category:</span>{" "}
            {product.category}
          </p>

          {/* Buttons */}
          <div className="flex gap-4 mt-6">
            <button className="flex-1 py-3 bg-orange-500 text-white font-semibold rounded-lg hover:bg-orange-600">
              ADD TO CART 
            </button>
            <button className="flex-1 py-3 bg-yellow-500 text-white font-semibold rounded-lg hover:bg-yellow-600">
              BUY NOW 
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default UserPage
