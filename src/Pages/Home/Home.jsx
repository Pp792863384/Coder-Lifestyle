import React from 'react'
import Navbar from '../../components/Navbar/Navbar'
import Banner from '../../components/Banner/Banner'
import Products from '../Products/Products'
import Footer from '../../components/Footer/Footer'

export default function Home() {
  return (
    <>
      <Navbar />
      <Banner />
      <Products showNavbar={false} showFooter={false} />
      <Footer />
    </>
  )
}
