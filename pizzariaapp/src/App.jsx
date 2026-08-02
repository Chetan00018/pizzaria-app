import Footer from "./components/footer/footer"
import Navbar from "./components/Navbar/Navbar"
import AppRoutes from "./pages/AppRoutes"

const App = () => {
  return (
    <div>
      <Navbar/>
      <AppRoutes/>
      <Footer/>
    </div>
  )
}

export default App
