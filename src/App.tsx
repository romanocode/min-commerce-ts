import { createBrowserRouter, RouterProvider, Link, Outlet } from 'react-router-dom';

import './index.css'

import { HomePage } from './pages/HomePage';
import { CartPage } from './pages/CartPage';
import { CheckoutPage } from './pages/CheckoutPage';

import { CartProvider } from './contexts/CartContext';

function Layout(){
  return(
    <>
      <header>
        <nav>
          <ul className='flex list-none gap-4 justify-end h-10vh'>
          <li>
            <Link to="/">Home</Link>
          </li>
          <li>
            <Link to = "/cart">Carrito</Link>
          </li>
          <li>
            <Link to = "/check">Checkout</Link>
          </li>
          </ul>
        </nav>
      </header>
       <main className='w-full h-[100vh] flex justify-center items-center'>
        <Outlet />        
      </main>
    
    </>
  );
}




function App() {

  const router = createBrowserRouter([  
    
    {
      path: "/",
      element: <Layout />,
      children: [

              {
      index : true,
      element: <HomePage />
                },

                {
      path: "/cart",
      element: <CartPage />,
                },

                {
      path: "/Check",
      element: <CheckoutPage />,
                },
                ]
    },
    


  ]);


  return <CartProvider><RouterProvider router={router} /> </CartProvider> 
    
}

export default App
