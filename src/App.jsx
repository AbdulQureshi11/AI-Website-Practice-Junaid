import { createBrowserRouter, createRoutesFromElements, Route, RouterProvider } from 'react-router-dom'
import Home from './Pages/Home'
import Aboutus from './Pages/Aboutus'
import Contactus from './Pages/Contactus'
import Product from './Pages/Products'
import Dashbaord from './Pages/Dashbaord'
import Navigation from './Pages/Navigation/Navigation'

const App = () => {

  const router = createBrowserRouter(
    createRoutesFromElements(
      <Route path='/' element={<Navigation />}>

        <Route path='/' element={<Home />} />
        <Route path='/aboutus' element={<Aboutus />} />
        <Route path='/contactus' element={<Contactus />} />
        <Route path='/product' element={<Product />} />
        <Route path='/Dashboard' element={<Dashbaord />} />
        
      </Route>
    )
  )

  return (
    <div>
          <RouterProvider router={router} />
    </div>
  )
}

export default App
