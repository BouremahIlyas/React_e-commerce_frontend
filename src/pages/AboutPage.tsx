import { useTranslation } from 'react-i18next'
import { FiUsers, FiAward, FiTrendingUp, FiThumbsUp } from 'react-icons/fi'

const AboutPage = () => {
  const { t } = useTranslation()

  return (
    <div className="container-custom py-12">
      {/* Hero Section */}
      <div className="text-center mb-16">
        <h1 className="text-4xl font-bold mb-4">About SportFit</h1>
        <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
          Premium sports clothes, fitness equipment and street workout complements for athletes of all levels.
        </p>
      </div>

      {/* Our Mission */}
      <div className="mb-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold mb-4">Our Mission</h2>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              At SportFit, we believe that everyone deserves access to high-quality sports equipment and apparel that enhances performance and comfort. Our mission is to provide premium products that help you achieve your fitness goals, whether you're a professional athlete or just starting your fitness journey.
            </p>
            <p className="text-gray-600 dark:text-gray-400">
              We are committed to sustainability, quality, and innovation in everything we do. Our team works tirelessly to source the best materials and partner with ethical manufacturers to create products that are not only functional but also environmentally responsible.
            </p>
          </div>
          <div className="rounded-lg overflow-hidden">
            <img 
              src="https://images.unsplash.com/photo-1571902943202-507ec2618e8f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80" 
              alt="Team working together" 
              className="w-full h-auto"
            />
          </div>
        </div>
      </div>

      {/* Our Values */}
      <div className="mb-16">
        <h2 className="text-3xl font-bold mb-8 text-center">Our Values</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
            <div className="text-primary-light dark:text-primary-dark mb-4">
              <FiUsers className="w-10 h-10" />
            </div>
            <h3 className="text-xl font-bold mb-2">Community</h3>
            <p className="text-gray-600 dark:text-gray-400">
              We believe in building a strong community of fitness enthusiasts who support and inspire each other.
            </p>
          </div>
          <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
            <div className="text-primary-light dark:text-primary-dark mb-4">
              <FiAward className="w-10 h-10" />
            </div>
            <h3 className="text-xl font-bold mb-2">Quality</h3>
            <p className="text-gray-600 dark:text-gray-400">
              We never compromise on quality, ensuring that every product meets our high standards.
            </p>
          </div>
          <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
            <div className="text-primary-light dark:text-primary-dark mb-4">
              <FiTrendingUp className="w-10 h-10" />
            </div>
            <h3 className="text-xl font-bold mb-2">Innovation</h3>
            <p className="text-gray-600 dark:text-gray-400">
              We constantly seek new technologies and materials to improve our products and your performance.
            </p>
          </div>
          <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
            <div className="text-primary-light dark:text-primary-dark mb-4">
              <FiThumbsUp className="w-10 h-10" />
            </div>
            <h3 className="text-xl font-bold mb-2">Sustainability</h3>
            <p className="text-gray-600 dark:text-gray-400">
              We are committed to reducing our environmental impact through responsible sourcing and production.
            </p>
          </div>
        </div>
      </div>

      {/* Our Story */}
      <div className="mb-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="order-2 md:order-1 rounded-lg overflow-hidden">
            <img 
              src="https://images.unsplash.com/photo-1574629810360-7efbbe195018?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80" 
              alt="SportFit store" 
              className="w-full h-auto"
            />
          </div>
          <div className="order-1 md:order-2">
            <h2 className="text-3xl font-bold mb-4">Our Story</h2>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              SportFit was founded in 2015 by a group of fitness enthusiasts who were frustrated with the lack of high-quality, affordable sports equipment on the market. What started as a small online store has grown into a global brand with a loyal customer base.
            </p>
            <p className="text-gray-600 dark:text-gray-400">
              Today, we offer a wide range of products for various sports and fitness activities, from professional training equipment to comfortable workout apparel. Our team has expanded, but our commitment to quality and customer satisfaction remains at the core of everything we do.
            </p>
          </div>
        </div>
      </div>

      {/* Team */}
      <div>
        <h2 className="text-3xl font-bold mb-8 text-center">Our Team</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="rounded-full overflow-hidden w-48 h-48 mx-auto mb-4">
              <img 
                src="https://images.unsplash.com/photo-1568602471122-7832951cc4c5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&q=80" 
                alt="CEO" 
                className="w-full h-full object-cover"
              />
            </div>
            <h3 className="text-xl font-bold">Alex Johnson</h3>
            <p className="text-gray-600 dark:text-gray-400">Founder & CEO</p>
          </div>
          <div className="text-center">
            <div className="rounded-full overflow-hidden w-48 h-48 mx-auto mb-4">
              <img 
                src="https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&q=80" 
                alt="Head of Design" 
                className="w-full h-full object-cover"
              />
            </div>
            <h3 className="text-xl font-bold">Sarah Chen</h3>
            <p className="text-gray-600 dark:text-gray-400">Head of Product Design</p>
          </div>
          <div className="text-center">
            <div className="rounded-full overflow-hidden w-48 h-48 mx-auto mb-4">
              <img 
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&q=80" 
                alt="CTO" 
                className="w-full h-full object-cover"
              />
            </div>
            <h3 className="text-xl font-bold">Michael Rodriguez</h3>
            <p className="text-gray-600 dark:text-gray-400">Chief Technology Officer</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AboutPage