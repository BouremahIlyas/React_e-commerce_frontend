import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { FiShoppingCart, FiHeart, FiShare2 } from 'react-icons/fi'
import { useCart } from '../contexts/CartContext'

// Mock data for products (same as in ProductsPage)
const mockProducts = [
  {
    id: 1,
    name: 'Pro Training Shoes',
    price: 129.99,
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80',
    category: 'fitness',
    rating: 4.5,
    description: 'Professional training shoes designed for maximum comfort and performance. These shoes feature advanced cushioning technology and breathable materials to keep your feet comfortable during intense workouts.',
    features: [
      'Breathable mesh upper',
      'Responsive cushioning',
      'Durable rubber outsole',
      'Lightweight design',
      'Available in multiple colors'
    ],
    sizes: ['7', '8', '9', '10', '11', '12'],
    colors: ['Black', 'White', 'Red', 'Blue'],
    stock: 15
  },
  {
    id: 2,
    name: 'Performance T-Shirt',
    price: 34.99,
    image: 'https://images.unsplash.com/photo-1581655353564-df123a1eb820?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80',
    category: 'clothing',
    rating: 4.2,
    description: 'High-performance t-shirt made with moisture-wicking fabric to keep you dry during workouts. The lightweight material and ergonomic design provide maximum comfort and freedom of movement.',
    features: [
      'Moisture-wicking fabric',
      'Anti-odor technology',
      'UPF 30+ sun protection',
      'Flatlock seams to prevent chafing',
      'Reflective details for visibility'
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Black', 'White', 'Blue', 'Green'],
    stock: 25
  },
  {
    id: 3,
    name: 'Adjustable Dumbbell Set',
    price: 249.99,
    image: 'https://images.unsplash.com/photo-1584735935682-2f2b69dff9d2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80',
    category: 'fitness',
    rating: 4.8,
    description: 'Space-saving adjustable dumbbell set that replaces multiple sets of weights. Quick and easy weight adjustment mechanism allows you to change weights with a simple dial turn.',
    features: [
      'Adjustable from 5 to 52.5 lbs',
      'Space-efficient design',
      'Durable metal construction',
      'Easy weight selection dial',
      'Ergonomic handle for comfortable grip'
    ],
    sizes: ['One Size'],
    colors: ['Black/Chrome'],
    stock: 8
  },
  {
    id: 4,
    name: 'Compression Leggings',
    price: 59.99,
    image: 'https://images.unsplash.com/photo-1506902540976-5736893bc486?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80',
    category: 'clothing',
    rating: 4.3,
    description: 'High-performance compression leggings that support your muscles during workouts. The four-way stretch fabric moves with your body while providing compression benefits.',
    features: [
      'Four-way stretch fabric',
      'Moisture-wicking technology',
      'Flatlock seams to prevent chafing',
      'Hidden waistband pocket',
      'Squat-proof design'
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: ['Black', 'Navy', 'Burgundy', 'Gray'],
    stock: 20
  },
  {
    id: 5,
    name: 'Pull-Up Bar',
    price: 79.99,
    image: 'https://images.unsplash.com/photo-1598289431512-b97b0917affc?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80',
    category: 'streetWorkout',
    rating: 4.6,
    description: 'Heavy-duty doorway pull-up bar for effective upper body workouts at home. Multiple grip positions allow for a variety of exercises to target different muscle groups.',
    features: [
      'Supports up to 300 lbs',
      'Multiple grip positions',
      'No-screw installation option',
      'Foam padding for comfort',
      'Fits doorways 24" to 36" wide'
    ],
    sizes: ['One Size'],
    colors: ['Black'],
    stock: 12
  }
]

const ProductDetailPage = () => {
  const { t } = useTranslation()
  const { id } = useParams<{ id: string }>()
  const [product, setProduct] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [quantity, setQuantity] = useState(1)
  const [selectedSize, setSelectedSize] = useState('')
  const [selectedColor, setSelectedColor] = useState('')
  const [activeTab, setActiveTab] = useState('description')
  const { addToCart } = useCart()

  // Fetch product data
  useEffect(() => {
    // Simulate API call
    setLoading(true)
    setTimeout(() => {
      const foundProduct = mockProducts.find(p => p.id === parseInt(id || '0'))
      setProduct(foundProduct || null)
      if (foundProduct) {
        setSelectedSize(foundProduct.sizes[0])
        setSelectedColor(foundProduct.colors[0])
      }
      setLoading(false)
    }, 500)
  }, [id])

  // Related products (excluding current product)
  const relatedProducts = mockProducts
    .filter(p => p.id !== parseInt(id || '0'))
    .filter(p => product ? p.category === product.category : true)
    .slice(0, 4)

  const handleQuantityChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseInt(e.target.value)
    if (!isNaN(value) && value > 0 && value <= (product?.stock || 1)) {
      setQuantity(value)
    }
  }

  const incrementQuantity = () => {
    if (quantity < (product?.stock || 1)) {
      setQuantity(quantity + 1)
    }
  }

  const decrementQuantity = () => {
    if (quantity > 1) {
      setQuantity(quantity - 1)
    }
  }

  if (loading) {
    return (
      <div className="container-custom py-16 flex justify-center">
        <div className="animate-pulse flex flex-col items-center">
          <div className="h-8 w-64 bg-gray-300 dark:bg-gray-700 rounded mb-4"></div>
          <div className="h-4 w-32 bg-gray-300 dark:bg-gray-700 rounded"></div>
        </div>
      </div>
    )
  }

  if (!product) {
    return (
      <div className="container-custom py-16 text-center">
        <h1 className="text-2xl font-bold mb-4">Product Not Found</h1>
        <p className="mb-8">The product you are looking for does not exist.</p>
        <Link to="/products" className="btn-primary">
          {t('cart.continueShopping')}
        </Link>
      </div>
    )
  }

  return (
    <div className="container-custom py-12">
      {/* Breadcrumb */}
      <div className="mb-8">
        <nav className="flex">
          <Link to="/" className="text-gray-500 hover:text-primary-light dark:hover:text-primary-dark">
            {t('common.home')}
          </Link>
          <span className="mx-2 text-gray-500">/</span>
          <Link to="/products" className="text-gray-500 hover:text-primary-light dark:hover:text-primary-dark">
            {t('common.products')}
          </Link>
          <span className="mx-2 text-gray-500">/</span>
          <span className="text-gray-700 dark:text-gray-300">{product.name}</span>
        </nav>
      </div>

      {/* Product Details */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* Product Image */}
        <div className="rounded-lg overflow-hidden">
          <img 
            src={product.image} 
            alt={product.name} 
            className="w-full h-auto object-cover"
          />
        </div>

        {/* Product Info */}
        <div>
          <h1 className="text-3xl font-bold mb-2">{product.name}</h1>
          
          {/* Rating */}
          <div className="flex items-center mb-4">
            <div className="flex text-yellow-400">
              {[...Array(5)].map((_, i) => (
                <svg 
                  key={i} 
                  className={`w-5 h-5 ${i < Math.floor(product.rating) ? 'fill-current' : 'stroke-current fill-none'}`} 
                  viewBox="0 0 24 24"
                >
                  <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                </svg>
              ))}
            </div>
            <span className="text-sm text-gray-500 dark:text-gray-400 ml-1">{product.rating}</span>
          </div>

          {/* Price */}
          <div className="text-2xl font-bold text-primary-light dark:text-primary-dark mb-6">
            ${product.price.toFixed(2)}
          </div>

          {/* Short Description */}
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            {product.description.split('.')[0]}.
          </p>

          {/* Size Selection */}
          {product.sizes.length > 0 && (
            <div className="mb-6">
              <h3 className="text-sm font-medium mb-2">{t('products.size')}</h3>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((size: string) => (
                  <button
                    key={size}
                    className={`px-3 py-1 border rounded-md text-sm ${selectedSize === size ? 'border-primary-light bg-primary-light/10 text-primary-light dark:border-primary-dark dark:bg-primary-dark/10 dark:text-primary-dark' : 'border-gray-300 dark:border-gray-600'}`}
                    onClick={() => setSelectedSize(size)}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Color Selection */}
          {product.colors.length > 0 && (
            <div className="mb-6">
              <h3 className="text-sm font-medium mb-2">{t('products.color')}</h3>
              <div className="flex flex-wrap gap-2">
                {product.colors.map((color: string) => (
                  <button
                    key={color}
                    className={`px-3 py-1 border rounded-md text-sm ${selectedColor === color ? 'border-primary-light bg-primary-light/10 text-primary-light dark:border-primary-dark dark:bg-primary-dark/10 dark:text-primary-dark' : 'border-gray-300 dark:border-gray-600'}`}
                    onClick={() => setSelectedColor(color)}
                  >
                    {color}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Quantity */}
          <div className="mb-8">
            <h3 className="text-sm font-medium mb-2">{t('cart.quantity')}</h3>
            <div className="flex items-center">
              <button 
                onClick={decrementQuantity}
                className="w-10 h-10 border border-gray-300 dark:border-gray-600 flex items-center justify-center rounded-l-md"
                disabled={quantity <= 1}
              >
                -
              </button>
              <input 
                type="number" 
                value={quantity} 
                onChange={handleQuantityChange}
                min="1" 
                max={product.stock} 
                className="w-16 h-10 border-t border-b border-gray-300 dark:border-gray-600 text-center focus:outline-none dark:bg-gray-700"
              />
              <button 
                onClick={incrementQuantity}
                className="w-10 h-10 border border-gray-300 dark:border-gray-600 flex items-center justify-center rounded-r-md"
                disabled={quantity >= product.stock}
              >
                +
              </button>
              <span className="ml-4 text-sm text-gray-500 dark:text-gray-400">
                {product.stock} {t('products.available')}
              </span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-4">
            <button 
              className="btn-primary flex items-center gap-2"
              onClick={() => addToCart({
                id: product.id,
                name: product.name,
                price: product.price,
                image: product.image,
                size: selectedSize,
                color: selectedColor
              }, quantity)}
            >
              <FiShoppingCart />
              {t('products.addToCart')}
            </button>
            <button className="btn-outline flex items-center gap-2">
              <FiHeart />
              Add to Wishlist
            </button>
            <button className="p-3 border border-gray-300 dark:border-gray-600 rounded-md hover:bg-gray-100 dark:hover:bg-gray-700">
              <FiShare2 />
            </button>
          </div>
        </div>
      </div>

      {/* Product Tabs */}
      <div className="mt-16">
        <div className="border-b border-gray-200 dark:border-gray-700">
          <nav className="flex space-x-8">
            <button
              className={`py-4 px-1 border-b-2 font-medium text-sm ${activeTab === 'description' ? 'border-primary-light text-primary-light dark:border-primary-dark dark:text-primary-dark' : 'border-transparent text-gray-500 hover:text-gray-700 dark:hover:text-gray-300'}`}
              onClick={() => setActiveTab('description')}
            >
              {t('products.description')}
            </button>
            <button
              className={`py-4 px-1 border-b-2 font-medium text-sm ${activeTab === 'specifications' ? 'border-primary-light text-primary-light dark:border-primary-dark dark:text-primary-dark' : 'border-transparent text-gray-500 hover:text-gray-700 dark:hover:text-gray-300'}`}
              onClick={() => setActiveTab('specifications')}
            >
              {t('products.specifications')}
            </button>
            <button
              className={`py-4 px-1 border-b-2 font-medium text-sm ${activeTab === 'reviews' ? 'border-primary-light text-primary-light dark:border-primary-dark dark:text-primary-dark' : 'border-transparent text-gray-500 hover:text-gray-700 dark:hover:text-gray-300'}`}
              onClick={() => setActiveTab('reviews')}
            >
              {t('products.reviews')}
            </button>
          </nav>
        </div>

        <div className="py-8">
          {activeTab === 'description' && (
            <div>
              <p className="text-gray-600 dark:text-gray-400">
                {product.description}
              </p>
            </div>
          )}

          {activeTab === 'specifications' && (
            <div>
              <ul className="list-disc pl-5 space-y-2 text-gray-600 dark:text-gray-400">
                {product.features.map((feature: string, index: number) => (
                  <li key={index}>{feature}</li>
                ))}
              </ul>
            </div>
          )}

          {activeTab === 'reviews' && (
            <div>
              <p className="text-gray-600 dark:text-gray-400">
                Customer reviews will be displayed here.
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Related Products */}
      <div className="mt-16">
        <h2 className="text-2xl font-bold mb-8">{t('products.relatedProducts')}</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {relatedProducts.map((relatedProduct) => (
            <Link 
              key={relatedProduct.id} 
              to={`/products/${relatedProduct.id}`} 
              className="card group"
            >
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={relatedProduct.image} 
                  alt={relatedProduct.name} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-4">
                <h3 className="text-lg font-semibold mb-2">{relatedProduct.name}</h3>
                <div className="flex items-center mb-2">
                  <div className="flex text-yellow-400">
                    {[...Array(5)].map((_, i) => (
                      <svg 
                        key={i} 
                        className={`w-4 h-4 ${i < Math.floor(relatedProduct.rating) ? 'fill-current' : 'stroke-current fill-none'}`} 
                        viewBox="0 0 24 24"
                      >
                        <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                      </svg>
                    ))}
                  </div>
                  <span className="text-sm text-gray-500 dark:text-gray-400 ml-1">{relatedProduct.rating}</span>
                </div>
                <div className="font-bold">${relatedProduct.price.toFixed(2)}</div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}

export default ProductDetailPage