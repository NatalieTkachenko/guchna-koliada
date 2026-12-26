import { useState } from 'react'

import Hero from './components/Hero'
import StarSection from './components/StarSection'
import GallerySection from './components/GallerySection'
import DeliverySection from './components/DeliverySection'
import AboutFooterSection from './components/AboutFooterSextion'
import OrderModal from './components/OrderModal'

export default function App() {
  const [isOrderOpen, setIsOrderOpen] = useState(false)

  const handleOpenOrder = () => setIsOrderOpen(true)
  const handleCloseOrder = () => setIsOrderOpen(false)

  // const handleOrder = () => {
  //   console.log('Відкрити форму замовлення')
  // }

  const handleVideo = () => {
    console.log('Відкрити відео')
  }

  return (
    <main>
      <Hero onOrderClick={handleOpenOrder} onVideoClick={handleVideo} />
      <StarSection onOrderClick={handleOpenOrder} />
      <GallerySection />
      <DeliverySection />
      <AboutFooterSection />
      <OrderModal isOpen={isOrderOpen} onClose={handleCloseOrder} />
    </main>
  )
}
