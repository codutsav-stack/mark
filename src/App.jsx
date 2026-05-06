import React from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import ExamList from './components/ExamList'
import BookSection from './components/BookSection'
import BigSearch from './components/BigSearch'
import Footer from './components/Footer'

const App = () => {
  return (
    <>
      <Navbar/>
      <Hero/>
      <ExamList/>
      <BookSection/>
      <BigSearch/>
      <Footer/>
    </>
  )
}

export default App
