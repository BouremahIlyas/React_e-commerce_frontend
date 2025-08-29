import { useState, useEffect } from 'react'
import { useSearchParams, Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { FiFilter, FiX, FiChevronDown, FiChevronUp } from 'react-icons/fi'
import { useCart } from '../contexts/CartContext'


type Product = {
  id: number
  name: string
  price: number
  image: string
  category: string
  rating: number
  stock: number
}

// Mock data for products (same as in ProductDetailPage)
const mockProducts = [
  {
    id: 1,
    name: 'Pro Training Shoes',
    price: 129.99,
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80',
    category: 'fitness',
    rating: 4.5,
    stock: 15
  },
  {
    id: 2,
    name: 'Performance T-Shirt',
    price: 34.99,
    image: 'https://images.unsplash.com/photo-1581655353564-df123a1eb820?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80',
    category: 'clothing',
    rating: 4.2,
    stock: 25
  },
  {
    id: 3,
    name: 'Adjustable Dumbbell Set',
    price: 249.99,
    image: 'https://images.unsplash.com/photo-1584735935682-2f2b69dff9d2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80',
    category: 'fitness',
    rating: 4.8,
    stock: 8
  },
  {
    id: 4,
    name: 'Compression Leggings',
    price: 59.99,
    image: 'https://images.unsplash.com/photo-1506902540976-5736893bc486?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80',
    category: 'clothing',
    rating: 4.3,
    stock: 20
  },
  {
    id: 5,
    name: 'Pull-Up Bar',
    price: 79.99,
    image: 'https://images.unsplash.com/photo-1598289431512-b97b0917affc?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80',
    category: 'streetWorkout',
    rating: 4.6,
    stock: 12
  },
  {
    id: 6,
    name: 'Sports Water Bottle',
    price: 24.99,
    image: 'https://images.unsplash.com/photo-1523362628745-0c100150b504?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80',
    category: 'accessories',
    rating: 4.1,
    stock: 30
  },
  {
    id: 7,
    name: 'Resistance Bands Set',
    price: 29.99,
    image: 'https://images.unsplash.com/photo-1598575468023-f5f566c5e3b7?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80',
    category: 'fitness',
    rating: 4.4,
    stock: 18
  },
  {
    id: 8,
    name: 'Running Shorts',
    price: 39.99,
    image: 'https://images.unsplash.com/photo-1562886877-3a0d6e2a1e33?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80',
    category: 'clothing',
    rating: 4.0,
    stock: 22
  },
  {
    id: 9,
    name: 'Gymnastic Rings',
    price: 59.99,
    image: 'https://images.unsplash.com/photo-1598266663439-2056e6900338?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80',
    category: 'streetWorkout',
    rating: 4.7,
    stock: 10
  },
  {
    id: 10,
    name: 'Fitness Tracker',
    price: 89.99,
    image: 'https://images.unsplash.com/photo-1576243345690-4e4b79b63288?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80',
    category: 'accessories',
    rating: 4.5,
    stock: 15
  },
  {
    id: 11,
    name: 'Yoga Mat',
    price: 49.99,
    image: 'https://images.unsplash.com/photo-1592432678016-e910b452f9a2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80',
    category: 'fitness',
    rating: 4.3,
    stock: 20
  },
  {
    id: 12,
    name: 'Compression Socks',
    price: 19.99,
    image: 'https://images.unsplash.com/photo-1617606002806-94e279c22f8e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80',
    category: 'accessories',
    rating: 4.0,
    stock: 25
  }
]

const categories = [
  { id: 'all', name: 'All Categories' },
  { id: 'fitness', name: 'Fitness Equipment' },
  { id: 'clothing', name: 'Sports Clothing' },
  { id: 'streetWorkout', name: 'Street Workout' },
  { id: 'accessories', name: 'Accessories' }
]

const priceRanges = [
  { id: 'all', name: 'All Prices' },
  { id: '0-25', name: 'Under $25' },
  { id: '25-50', name: '$25 to $50' },
  { id: '50-100', name: '$50 to $100' },
  { id: '100-plus', name: 'Over $100' }
]

const sortOptions = [
  { id: 'featured', name: 'Featured' },
  { id: 'price-low', name: 'Price: Low to High' },
  { id: 'price-high', name: 'Price: High to Low' },
  { id: 'rating', name: 'Highest Rated' },
  { id: 'newest', name: 'Newest' }
]

// Create a separate component for the Add to Cart button
const AddToCartButton = ({ product, t }: { product: Product, t: any }) => {
  const { addToCart } = useCart();
  
  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      size: 'default',
      color: 'default'
    }, 1);
  };
  
  return (
    <button 
      className="btn-primary text-sm py-1 px-3 absolute bottom-4 right-4"
      onClick={handleClick}
    >
      {t('products.addToCart')}
    </button>
  );
};

const ProductsPage = () => {
  const { t } = useTranslation()
  const { addToCart } = useCart()
  const [searchParams, setSearchParams] = useSearchParams()
  const [products, setProducts] = useState(mockProducts)
  const [loading, setLoading] = useState(false)
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false)
  
  // Filter states
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || 'all')
  const [selectedPriceRange, setSelectedPriceRange] = useState('all')
  const [selectedSort, setSelectedSort] = useState('featured')
  const [expandedFilters, setExpandedFilters] = useState({
    category: true,
    price: true
  })

  // Add this function with proper type annotation
  const handleAddToCart = (product: Product) => {
    // Add exactly one item to cart
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      size: 'default',
      color: 'default'
    }, 1);
  }

  // Toggle filter sections on mobile
  const toggleFilterSection = (section: 'category' | 'price') => {
    setExpandedFilters({
      ...expandedFilters,
      [section]: !expandedFilters[section]
    })
  }

  // Apply filters and sorting
  useEffect(() => {
    setLoading(true)
    
    // Get category from URL if present
    const categoryParam = searchParams.get('category')
    if (categoryParam && categoryParam !== selectedCategory) {
      setSelectedCategory(categoryParam)
    }
    
    // Filter by category
    let filteredProducts = [...mockProducts]
    if (selectedCategory !== 'all') {
      filteredProducts = filteredProducts.filter(product => product.category === selectedCategory)
    }
    
    // Filter by price range
    if (selectedPriceRange !== 'all') {
      const [min, max] = selectedPriceRange.split('-').map(Number)
      if (max) {
        filteredProducts = filteredProducts.filter(product => product.price >= min && product.price <= max)
      } else {
        filteredProducts = filteredProducts.filter(product => product.price >= min)
      }
    }
    
    // Apply sorting
    switch (selectedSort) {
      case 'price-low':
        filteredProducts.sort((a, b) => a.price - b.price)
        break
      case 'price-high':
        filteredProducts.sort((a, b) => b.price - a.price)
        break
      case 'rating':
        filteredProducts.sort((a, b) => b.rating - a.rating)
        break
      case 'newest':
        // In a real app, we would sort by date
        // Here we just reverse the array to simulate newest items
        filteredProducts.reverse()
        break
      default:
        // 'featured' - no specific sorting
        break
    }
    
    setProducts(filteredProducts)
    setLoading(false)
  }, [selectedCategory, selectedPriceRange, selectedSort, searchParams])

  // Update URL when category changes
  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category)
    if (category === 'all') {
      searchParams.delete('category')
    } else {
      searchParams.set('category', category)
    }
    setSearchParams(searchParams)
  }

  return (
    <div className="container-custom py-8">
      {/* Breadcrumb */}
      <div className="mb-8">
        <nav className="flex">
          <Link to="/" className="text-gray-500 hover:text-primary-light dark:hover:text-primary-dark">
            {t('common.home')}
          </Link>
          <span className="mx-2 text-gray-500">/</span>
          <span className="text-gray-700 dark:text-gray-300">{t('common.products')}</span>
        </nav>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Mobile filter dialog */}
        <div className="lg:hidden">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-2xl font-bold">{t('common.products')}</h1>
            <button
              onClick={() => setMobileFiltersOpen(!mobileFiltersOpen)}
              className="flex items-center space-x-1 bg-gray-100 dark:bg-gray-700 px-4 py-2 rounded-md"
            >
              <FiFilter className="w-4 h-4" />
              <span>{t('products.filter')}</span>
            </button>
          </div>

          {mobileFiltersOpen && (
            <div className="fixed inset-0 z-40 flex">
              {/* Backdrop */}
              <div 
                className="fixed inset-0 bg-black bg-opacity-25" 
                onClick={() => setMobileFiltersOpen(false)}
              />
              
              {/* Filters panel */}
              <div className="relative ml-auto flex h-full w-full max-w-xs flex-col overflow-y-auto bg-white dark:bg-gray-800 py-4 pb-12 shadow-xl">
                <div className="flex items-center justify-between px-4">
                  <h2 className="text-lg font-medium">{t('products.filter')}</h2>
                  <button
                    type="button"
                    className="-mr-2 flex h-10 w-10 items-center justify-center rounded-md p-2 text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700"
                    onClick={() => setMobileFiltersOpen(false)}
                  >
                    <FiX className="h-6 w-6" />
                  </button>
                </div>

                {/* Mobile filters */}
                <div className="mt-4 border-t border-gray-200 dark:border-gray-700">
                  {/* Category filter */}
                  <div className="px-4 py-6 border-b border-gray-200 dark:border-gray-700">
                    <div 
                      className="flex items-center justify-between cursor-pointer"
                      onClick={() => toggleFilterSection('category')}
                    >
                      <h3 className="text-sm font-medium">{t('products.category')}</h3>
                      {expandedFilters.category ? <FiChevronUp /> : <FiChevronDown />}
                    </div>
                    
                    {expandedFilters.category && (
                      <div className="mt-4 space-y-2">
                        {categories.map((category) => (
                          <div key={category.id} className="flex items-center">
                            <input
                              id={`category-${category.id}-mobile`}
                              name="category"
                              type="radio"
                              checked={selectedCategory === category.id}
                              onChange={() => handleCategoryChange(category.id)}
                              className="h-4 w-4 text-primary-light dark:text-primary-dark focus:ring-primary-light dark:focus:ring-primary-dark"
                            />
                            <label
                              htmlFor={`category-${category.id}-mobile`}
                              className="ml-3 text-sm text-gray-600 dark:text-gray-400"
                            >
                              {category.name}
                            </label>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Price filter */}
                  <div className="px-4 py-6">
                    <div 
                      className="flex items-center justify-between cursor-pointer"
                      onClick={() => toggleFilterSection('price')}
                    >
                      <h3 className="text-sm font-medium">{t('products.price')}</h3>
                      {expandedFilters.price ? <FiChevronUp /> : <FiChevronDown />}
                    </div>
                    
                    {expandedFilters.price && (
                      <div className="mt-4 space-y-2">
                        {priceRanges.map((range) => (
                          <div key={range.id} className="flex items-center">
                            <input
                              id={`price-${range.id}-mobile`}
                              name="price"
                              type="radio"
                              checked={selectedPriceRange === range.id}
                              onChange={() => setSelectedPriceRange(range.id)}
                              className="h-4 w-4 text-primary-light dark:text-primary-dark focus:ring-primary-light dark:focus:ring-primary-dark"
                            />
                            <label
                              htmlFor={`price-${range.id}-mobile`}
                              className="ml-3 text-sm text-gray-600 dark:text-gray-400"
                            >
                              {range.name}
                            </label>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Desktop filters */}
        <div className="hidden lg:block w-64 flex-shrink-0">
          <h1 className="text-2xl font-bold mb-8">{t('common.products')}</h1>
          
          {/* Category filter */}
          <div className="mb-8">
            <h3 className="text-sm font-medium mb-4">{t('products.category')}</h3>
            <div className="space-y-3">
              {categories.map((category) => (
                <div key={category.id} className="flex items-center">
                  <input
                    id={`category-${category.id}`}
                    name="category"
                    type="radio"
                    checked={selectedCategory === category.id}
                    onChange={() => handleCategoryChange(category.id)}
                    className="h-4 w-4 text-primary-light dark:text-primary-dark focus:ring-primary-light dark:focus:ring-primary-dark"
                  />
                  <label
                    htmlFor={`category-${category.id}`}
                    className="ml-3 text-sm text-gray-600 dark:text-gray-400"
                  >
                    {category.name}
                  </label>
                </div>
              ))}
            </div>
          </div>

          {/* Price filter */}
          <div className="mb-8">
            <h3 className="text-sm font-medium mb-4">{t('products.price')}</h3>
            <div className="space-y-3">
              {priceRanges.map((range) => (
                <div key={range.id} className="flex items-center">
                  <input
                    id={`price-${range.id}`}
                    name="price"
                    type="radio"
                    checked={selectedPriceRange === range.id}
                    onChange={() => setSelectedPriceRange(range.id)}
                    className="h-4 w-4 text-primary-light dark:text-primary-dark focus:ring-primary-light dark:focus:ring-primary-dark"
                  />
                  <label
                    htmlFor={`price-${range.id}`}
                    className="ml-3 text-sm text-gray-600 dark:text-gray-400"
                  >
                    {range.name}
                  </label>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Product grid */}
        <div className="flex-1">
          {/* Sort dropdown */}
          <div className="flex justify-between items-center mb-6">
            <p className="text-sm text-gray-500 dark:text-gray-400">
              {products.length} {products.length === 1 ? 'product' : 'products'}
            </p>
            <div className="flex items-center">
              <label htmlFor="sort" className="text-sm font-medium mr-2">
                {t('products.sort')}:
              </label>
              <select
                id="sort"
                value={selectedSort}
                onChange={(e) => setSelectedSort(e.target.value)}
                className="text-sm border-gray-300 dark:border-gray-600 rounded-md focus:ring-primary-light dark:focus:ring-primary-dark focus:border-primary-light dark:focus:border-primary-dark dark:bg-gray-700"
              >
                {sortOptions.map((option) => (
                  <option key={option.id} value={option.id}>
                    {option.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Products */}
          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(6)].map((_, index) => (
                <div key={index} className="animate-pulse">
                  <div className="bg-gray-300 dark:bg-gray-700 h-64 rounded-lg mb-4"></div>
                  <div className="h-4 bg-gray-300 dark:bg-gray-700 rounded w-3/4 mb-2"></div>
                  <div className="h-4 bg-gray-300 dark:bg-gray-700 rounded w-1/2"></div>
                </div>
              ))}
            </div>
          ) : products.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {products.map((product) => (
                <div key={product.id} className="relative">
                  <Link 
                    to={`/products/${product.id}`} 
                    className="card group hover:shadow-lg transition-all duration-300 block"
                  >
                    <div className="relative h-64 overflow-hidden">
                      <img 
                        src={product.image} 
                        alt={product.name} 
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <div className="p-4">
                      <h3 className="text-lg font-semibold mb-2">{product.name}</h3>
                      <div className="flex items-center mb-2">
                        <div className="flex text-yellow-400">
                          {[...Array(5)].map((_, i) => (
                            <svg 
                              key={i} 
                              className={`w-4 h-4 ${i < Math.floor(product.rating) ? 'fill-current' : 'stroke-current fill-none'}`} 
                              viewBox="0 0 24 24"
                            >
                              <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                            </svg>
                          ))}
                        </div>
                        <span className="text-sm text-gray-500 dark:text-gray-400 ml-1">{product.rating}</span>
                      </div>
                      <div className="mt-auto flex justify-between items-center">
                        <span className="text-lg font-bold">${product.price.toFixed(2)}</span>
                      </div>
                    </div>
                  </Link>
                  <AddToCartButton product={product} t={t} />
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-lg text-gray-600 dark:text-gray-400 mb-4">No products found matching your criteria.</p>
              <button 
                onClick={() => {
                  setSelectedCategory('all')
                  setSelectedPriceRange('all')
                  setSelectedSort('featured')
                  searchParams.delete('category')
                  setSearchParams(searchParams)
                }}
                className="btn-primary"
              >
                Reset Filters
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default ProductsPage