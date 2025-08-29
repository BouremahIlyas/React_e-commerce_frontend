import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import { FiTrash2 } from 'react-icons/fi'
import { useCart } from '../contexts/CartContext'

const CartPage = () => {
  const { t } = useTranslation()
  const { cartItems, removeFromCart, updateQuantity, getCartTotal, clearCart } = useCart()

  const handleQuantityChange = (id: number, newQuantity: number) => {
    if (newQuantity >= 1) {
      updateQuantity(id, newQuantity)
    }
  }

  const subtotal = getCartTotal()
  const shipping = subtotal > 0 ? 9.99 : 0
  const tax = subtotal * 0.1 // 10% tax
  const total = subtotal + shipping + tax

  return (
    <div className="container-custom py-12">
      <h1 className="text-3xl font-bold mb-8">{t('cart.title')}</h1>

      {cartItems.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-xl mb-6">{t('cart.empty')}</p>
          <Link to="/products" className="btn-primary">
            {t('cart.continueShopping')}
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            {cartItems.map((item) => (
              <div key={`${item.id}-${item.size}-${item.color}`} className="flex items-center border-b dark:border-gray-700 py-4">
                <img 
                  src={item.image} 
                  alt={item.name} 
                  className="w-20 h-20 object-cover rounded"
                />
                <div className="ml-4 flex-grow">
                  <h3 className="font-semibold">{item.name}</h3>
                  <div className="text-sm text-gray-600 dark:text-gray-400">
                    <p>{t('cart.size')}: {item.size}</p>
                    <p>{t('cart.color')}: {item.color}</p>
                  </div>
                </div>
                <div className="flex items-center">
                  <button 
                    className="w-8 h-8 flex items-center justify-center border dark:border-gray-700 rounded-l"
                    onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                  >
                    -
                  </button>
                  <span className="w-10 h-8 flex items-center justify-center border-t border-b dark:border-gray-700">
                    {item.quantity}
                  </span>
                  <button 
                    className="w-8 h-8 flex items-center justify-center border dark:border-gray-700 rounded-r"
                    onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                  >
                    +
                  </button>
                </div>
                <div className="ml-6 text-right">
                  <p className="font-semibold">${(item.price * item.quantity).toFixed(2)}</p>
                  <button 
                    className="text-red-500 mt-1"
                    onClick={() => removeFromCart(item.id)}
                  >
                    <FiTrash2 />
                  </button>
                </div>
              </div>
            ))}
            <div className="mt-6">
              <Link to="/products" className="text-primary-light dark:text-primary-dark hover:underline flex items-center">
                ← {t('cart.continueShopping')}
              </Link>
            </div>
          </div>
          <div className="bg-gray-50 dark:bg-gray-800 p-6 rounded-lg h-fit">
            <h2 className="text-xl font-bold mb-4">{t('cart.orderSummary')}</h2>
            <div className="space-y-2 border-b dark:border-gray-700 pb-4 mb-4">
              <div className="flex justify-between">
                <span>{t('cart.subtotal')}</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>{t('cart.shipping')}</span>
                <span>${shipping.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>{t('cart.tax')}</span>
                <span>${tax.toFixed(2)}</span>
              </div>
            </div>
            <div className="flex justify-between font-bold text-lg">
              <span>{t('cart.total')}</span>
              <span>${total.toFixed(2)}</span>
            </div>
            <button className="btn-primary w-full mt-6">
              {t('cart.checkout')}
            </button>
            <button 
              className="w-full mt-4 py-2 px-4 border border-gray-300 dark:border-gray-600 rounded-md text-center hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
              onClick={() => clearCart()}
            >
              {t('cart.clearCart')}
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default CartPage