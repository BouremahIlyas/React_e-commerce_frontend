import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { FiSun, FiMoon, FiShoppingCart, FiUser, FiMenu, FiX } from 'react-icons/fi'
import { useTranslation } from 'react-i18next'
import { useCart } from '../../contexts/CartContext'

interface NavbarProps {
  toggleTheme: () => void;
  currentTheme: 'light' | 'dark';
  changeLanguage: (lng: string) => void;
  currentLanguage: string;
}

const Navbar = ({ toggleTheme, currentTheme, changeLanguage, currentLanguage }: NavbarProps) => {
  const { t, i18n } = useTranslation()
  const location = useLocation()
  const { getCartCount } = useCart()
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  // Cycle through languages: English -> Spanish -> French -> English
  const toggleLanguage = () => {
    let newLanguage = 'en';
    
    if (currentLanguage === 'en') {
      newLanguage = 'es';
    } else if (currentLanguage === 'es') {
      newLanguage = 'fr';
    } else {
      newLanguage = 'en';
    }
    
    changeLanguage(newLanguage)
    localStorage.setItem('language', newLanguage)
  }

  return (
    <header className="bg-gray-900 text-white py-4">
      <div className="container-custom flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="text-2xl font-bold text-primary-light">
          SportFit
        </Link>

        {/* Mobile menu button */}
        <button
          className="lg:hidden text-white"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
        </button>

        {/* Desktop navigation */}
        <nav className="hidden lg:flex items-center space-x-8">
          <Link to="/" className="hover:text-primary-light transition-colors">
            {t('nav.home')}
          </Link>
          <Link to="/products" className="hover:text-primary-light transition-colors">
            {t('nav.products')}
          </Link>
          <Link to="/about" className="hover:text-primary-light transition-colors">
            {t('nav.about')}
          </Link>
          <Link to="/contact" className="hover:text-primary-light transition-colors">
            {t('nav.contact')}
          </Link>
        </nav>

        {/* Desktop actions */}
        <div className="hidden lg:flex items-center space-x-4">
          <button onClick={toggleTheme} className="p-2 rounded-full hover:bg-gray-800 transition-colors">
            {currentTheme === 'dark' ? <FiSun size={20} /> : <FiMoon size={20} />}
          </button>
          
          <button 
            onClick={toggleLanguage} 
            className="p-2 rounded-full hover:bg-gray-800 transition-colors"
          >
            {currentLanguage === 'en' ? 'ES' : currentLanguage === 'es' ? 'FR' : 'EN'}
          </button>
          
          <Link to="/cart" className="p-2 rounded-full hover:bg-gray-800 transition-colors relative">
            <FiShoppingCart size={20} />
            {getCartCount() > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                {getCartCount()}
              </span>
            )}
          </Link>
          
          <Link to="/account" className="p-2 rounded-full hover:bg-gray-800 transition-colors">
            <FiUser size={20} />
          </Link>
        </div>

        {/* Mobile menu */}
        {isMenuOpen && (
          <div className="lg:hidden fixed inset-0 z-50 bg-gray-900 bg-opacity-95">
            <div className="container-custom py-4">
              <div className="flex justify-between items-center mb-8">
                <Link to="/" className="text-2xl font-bold text-primary-light">
                  SportFit
                </Link>
                <button onClick={() => setIsMenuOpen(false)}>
                  <FiX size={24} />
                </button>
              </div>
              
              <nav className="flex flex-col space-y-6 text-xl">
                <Link to="/" className="hover:text-primary-light transition-colors">
                  {t('nav.home')}
                </Link>
                <Link to="/products" className="hover:text-primary-light transition-colors">
                  {t('nav.products')}
                </Link>
                <Link to="/about" className="hover:text-primary-light transition-colors">
                  {t('nav.about')}
                </Link>
                <Link to="/contact" className="hover:text-primary-light transition-colors">
                  {t('nav.contact')}
                </Link>
              </nav>
              
              <div className="mt-8 flex items-center space-x-6">
                <button onClick={toggleTheme} className="flex items-center space-x-2">
                  {currentTheme === 'dark' ? <FiSun size={20} /> : <FiMoon size={20} />}
                  <span>{currentTheme === 'dark' ? t('nav.lightMode') : t('nav.darkMode')}</span>
                </button>
                
                <button 
                  onClick={toggleLanguage} 
                  className="flex items-center space-x-2"
                >
                  <span>{getFullLanguageName()}</span>
                </button>
                
                <Link to="/cart" className="flex items-center space-x-2 relative">
                  <FiShoppingCart size={20} />
                  <span>{t('nav.cart')}</span>
                  {getCartCount() > 0 && (
                    <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                      {getCartCount()}
                    </span>
                  )}
                </Link>
                
                <Link to="/account" className="flex items-center space-x-2">
                  <FiUser size={20} />
                  <span>{t('nav.account')}</span>
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}

// Helper function to get full language name
const getFullLanguageName = () => {
  const { i18n } = useTranslation();
  switch (i18n.language) {
    case 'en': return 'Español';
    case 'es': return 'Français';
    case 'fr': return 'English';
    default: return 'English';
  }
}

export default Navbar