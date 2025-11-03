function ProductCard({ product, onAddToCart }) {
    const isOutofStock = product.stockcount === 0;

    return(
        <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
      <div className="mb-4">
        <h3 className="text-lg font-semibold text-gray-800 mb-1">{product.name}</h3>
        <p className="text-sm text-gray-500">{product.category}</p>
      </div>
      
      <div className="mb-4">
        <p className="text-2xl font-bold text-blue-600">${product.price.toFixed(2)}</p>
        <p className={`text-sm mt-1 ${isOutOfStock ? 'text-red-600 font-semibold' : 'text-gray-600'}`}>
          {isOutOfStock ? 'Out of stock' : `${product.stockCount} in stock`}
        </p>
      </div>

      <button
      onClick={() => onAddToCart(product)}
      disabled={isOutOfStock}
      className={`w-full py-2 px-4 rounded-md font-medium transition-colors ${
        isOutofStock
        ? 'bg-gray300 text-gray-500 cursor-not-allowed'
        : 'bg-blue-600 text-white hover:bg-blue-700'
      }`}
      >
        {isOutofStock ? 'Out of Stock' : 'Add to Cart'}
      </button>
      </div>
    )
}