import { createBrowserRouter, RouterProvider } from "react-router-dom"
import { Home } from "./pages/Home"
import { About } from "./pages/About"
import { AppLayout } from "./components/layOut/AppLayout"


const App = () => {

  const router = createBrowserRouter([

    {
      path: "/",
      element: <AppLayout />,
      children: [
        {
          path: "/",
          element: <Home/>
        },
        {
          path: "/about",
          element: <About/>
        }
      ]
    }
  ])


  return <RouterProvider router={router} />
}

export default App