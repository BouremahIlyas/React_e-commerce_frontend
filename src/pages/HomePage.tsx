import { useTranslation } from 'react-i18next'
import HeroSection from '../components/Home/HeroSection'
import FeaturedProducts from '../components/Home/FeaturedProducts'
import CategoriesSection from '../components/Home/CategoriesSection'
import HotDeals from '../components/Home/HotDeals'

const HomePage = () => {
  const { t } = useTranslation()

  return (
    <div>
      <HeroSection />
      <FeaturedProducts />
      <CategoriesSection />
      <HotDeals />
    </div>
  )
}

export default HomePage