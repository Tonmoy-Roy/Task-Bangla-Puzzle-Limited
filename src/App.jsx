import './App.css'
import Footer from './components/Footer/Footer'
import Getaways from './components/Getaways/Getaways'
import Category from './components/Main/Category'
import Navbar from './components/Navbar/Navbar'

function App() {

  return (
    <>
      <Navbar></Navbar>
      <Category></Category>
      <Getaways></Getaways>
      <Footer></Footer>
    </>
  )
}

export default App
