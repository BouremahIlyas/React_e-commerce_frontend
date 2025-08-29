import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

const NotFoundPage = () => {
  const { t } = useTranslation()

  return (
    <div className="container-custom py-16 flex flex-col items-center justify-center">
      <div className="text-center">
        <h1 className="text-6xl font-bold text-primary-light dark:text-primary-dark mb-4">404</h1>
        <h2 className="text-2xl font-semibold mb-6">{t('common.pageNotFound') || 'Page Not Found'}</h2>
        <p className="text-gray-600 dark:text-gray-400 mb-8">
          {t('common.pageNotFoundMessage') || 'The page you are looking for might have been removed or is temporarily unavailable.'}
        </p>
        <Link 
          to="/" 
          className="btn-primary inline-block"
        >
          {t('common.backToHome') || 'Back to Home'}
        </Link>
      </div>
    </div>
  )
}

export default NotFoundPage