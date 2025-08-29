import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'

const HotDeals = () => {
  const { t } = useTranslation()

  const deals = [
    {
      id: 1,
      title: 'Summer Sale',
      discount: 30,
      image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80',
      link: '/products?discount=true'
    },
    {
      id: 2,
      title: 'New Arrivals',
      discount: 15,
      image: 'https://images.unsplash.com/photo-1556817411-31ae72fa3ea0?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80',
      link: '/products?new=true'
    }
  ]

  return (
    <section className="py-12 bg-gray-50 dark:bg-gray-900">
      <div className="container-custom">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold mb-2">{t('home.hotDeals.title')}</h2>
          <p className="text-gray-600 dark:text-gray-400">{t('home.hotDeals.subtitle')}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {deals.map((deal) => (
            <div key={deal.id} className="relative overflow-hidden rounded-lg group">
              <div className="absolute inset-0 bg-gradient-to-r from-primary-light/80 to-secondary-light/80 opacity-0 group-hover:opacity-90 transition-opacity duration-300 z-10"></div>
              
              <img 
                src={deal.image} 
                alt={deal.title} 
                className="w-full h-64 object-cover"
              />
              
              <div className="absolute inset-0 flex flex-col justify-center items-center p-6 z-20">
                <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg text-center transform translate-y-8 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                  <h3 className="text-xl font-bold mb-2">{deal.title}</h3>
                  <p className="text-2xl font-bold text-secondary-light mb-4">
                    {t('home.hotDeals.discount', { percent: deal.discount })}
                  </p>
                  <Link to={deal.link} className="btn-secondary">
                    {t('home.hero.cta')}
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default HotDeals