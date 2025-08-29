import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { FiFacebook, FiInstagram, FiTwitter, FiYoutube } from 'react-icons/fi'

const Footer = () => {
  const { t } = useTranslation()

  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-gray-100 dark:bg-gray-900 pt-12 pb-8">
      <div className="container-custom">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Company Info */}
          <div>
            <h3 className="text-lg font-bold mb-4">SportFit</h3>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              Premium sports clothes, fitness equipment and street workout complements.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-500 hover:text-primary-light dark:hover:text-primary-dark transition-colors">
                <FiFacebook className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-500 hover:text-primary-light dark:hover:text-primary-dark transition-colors">
                <FiInstagram className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-500 hover:text-primary-light dark:hover:text-primary-dark transition-colors">
                <FiTwitter className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-500 hover:text-primary-light dark:hover:text-primary-dark transition-colors">
                <FiYoutube className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-4">{t('common.home')}</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/products" className="text-gray-600 dark:text-gray-400 hover:text-primary-light dark:hover:text-primary-dark transition-colors">
                  {t('common.products')}
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-gray-600 dark:text-gray-400 hover:text-primary-light dark:hover:text-primary-dark transition-colors">
                  {t('common.about')}
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-gray-600 dark:text-gray-400 hover:text-primary-light dark:hover:text-primary-dark transition-colors">
                  {t('common.contact')}
                </Link>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-lg font-bold mb-4">{t('home.categories.title')}</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/products?category=fitness" className="text-gray-600 dark:text-gray-400 hover:text-primary-light dark:hover:text-primary-dark transition-colors">
                  {t('home.categories.fitness')}
                </Link>
              </li>
              <li>
                <Link to="/products?category=clothing" className="text-gray-600 dark:text-gray-400 hover:text-primary-light dark:hover:text-primary-dark transition-colors">
                  {t('home.categories.clothing')}
                </Link>
              </li>
              <li>
                <Link to="/products?category=streetWorkout" className="text-gray-600 dark:text-gray-400 hover:text-primary-light dark:hover:text-primary-dark transition-colors">
                  {t('home.categories.streetWorkout')}
                </Link>
              </li>
              <li>
                <Link to="/products?category=accessories" className="text-gray-600 dark:text-gray-400 hover:text-primary-light dark:hover:text-primary-dark transition-colors">
                  {t('home.categories.accessories')}
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-bold mb-4">{t('common.contact')}</h3>
            <address className="not-italic text-gray-600 dark:text-gray-400">
              <p>123 Sport Street</p>
              <p>Fitness City, FC 12345</p>
              <p className="mt-2">+1 (555) 123-4567</p>
              <p>support@sportfit.com</p>
            </address>
          </div>
        </div>

        <div className="pt-8 border-t border-gray-200 dark:border-gray-700 text-center text-gray-600 dark:text-gray-400 text-sm">
          <p>&copy; {currentYear} SportFit. {t('common.rights')}</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer