import './App.css'
import Footer from './components/Footer/Footer'
import Getaways from './components/Getaways/Getaways'
import Category from './components/Main/Category'
import HotelDetails from './components/Main/HotelDetails'
import Navbar from './components/Navbar/Navbar'

function App() {

  return (
    <>
      <Navbar></Navbar>
      <Category></Category>
      <HotelDetails></HotelDetails>
      <Getaways></Getaways>
      <Footer></Footer>
    </>
  )
}

export default App
