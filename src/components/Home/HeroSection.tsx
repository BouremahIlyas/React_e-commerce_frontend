import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'

const HeroSection = () => {
  const { t } = useTranslation()

  return (
    <section className="relative bg-gray-900 text-white">
      <div className="absolute inset-0 overflow-hidden">
        <img 
          src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1920&q=80" 
          alt="Sports equipment" 
          className="w-full h-full object-cover opacity-40"
        />
      </div>
      <div className="container-custom relative z-10 py-24 md:py-32">
        <div className="max-w-2xl">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            {t('home.hero.title')}
          </h1>
          <p className="text-xl mb-8">
            {t('home.hero.subtitle')}
          </p>
          <Link to="/products" className="btn-primary text-lg px-8 py-3">
            {t('home.hero.cta')}
          </Link>
        </div>
      </div>
    </section>
  )
}

export default HeroSection