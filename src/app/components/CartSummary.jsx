function CartSummary({ cart, onRemoveItem, onClearCart }) {
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  if (cart.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="flex items-center mb-4">
          <ShoppingCart className="w-6 h-6 text-gray-600 mr-2" />
          <h2 className="text-xl font-bold text-gray-800">Cart</h2>
        </div>
        <p className="text-gray-500">Your cart is empty</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center">
          <ShoppingCart className="w-6 h-6 text-gray-600 mr-2" />
          <h2 className="text-xl font-bold text-gray-800">Cart</h2>
        </div>
        <span className="bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
          {totalItems}
        </span>
      </div>

      <div className="space-y-3 mb-4">
        {cart.map(item => (
          <div key={item.id} className="flex justify-between items-center py-2 border-b">
            <div className="flex-1">
              <p className="font-medium text-gray-800">{item.name}</p>
              <p className="text-sm text-gray-600">
                ${item.price.toFixed(2)} × {item.quantity}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <p className="font-semibold text-gray-800">
                ${(item.price * item.quantity).toFixed(2)}
              </p>
              <button
                onClick={() => onRemoveItem(item.id)}
                className="text-red-600 hover:text-red-800 text-sm font-medium"
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="border-t pt-4">
        <div className="flex justify-between items-center mb-4">
          <span className="text-lg font-bold text-gray-800">Total:</span>
          <span className="text-2xl font-bold text-blue-600">
            ${totalPrice.toFixed(2)}
          </span>
        </div>
        <button
          onClick={onClearCart}
          className="w-full bg-red-600 text-white py-2 px-4 rounded-md font-medium hover:bg-red-700 transition-colors"
        >
          Clear Cart
        </button>
      </div>
    </div>
  );
}