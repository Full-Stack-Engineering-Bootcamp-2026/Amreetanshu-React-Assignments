import { BrowserRouter, Routes, Route } from "react-router-dom"

import Layout from "./layout/Layout"
import Home from "./pages/Home"
import Detail from "./pages/Details"
import Login from "./components/Login"
import Cards from "./pages/Cards"
import Files from "./pages/Files"
import Buttons from "./pages/Buttons"
import Modals from "./pages/Modals"
import Chart from "./pages/Charts"
import Table from "./pages/Table"
import Error from "./pages/Error"
import Signup from "./components/signup"
import Forgot from "./pages/Forgot"

import ProtectedRoute from "./components/ProtectedRoutes"

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          
          <Route path="login" element={<Login />} />
          <Route path="create" element={<Signup />} />
          <Route path="forgot" element={<Forgot />} />

          
          <Route
            index
            element={
              <ProtectedRoute>
                <Home />
              </ProtectedRoute>
            }
          />

          <Route
            path="detail"
            element={
              <ProtectedRoute>
                <Detail />
              </ProtectedRoute>
            }
          />

          <Route
            path="cards"
            element={
              <ProtectedRoute>
                <Cards />
              </ProtectedRoute>
            }
          />

          <Route
            path="files"
            element={
              <ProtectedRoute>
                <Files />
              </ProtectedRoute>
            }
          />

          <Route
            path="buttons"
            element={
              <ProtectedRoute>
                <Buttons />
              </ProtectedRoute>
            }
          />

          <Route
            path="modals"
            element={
              <ProtectedRoute>
                <Modals />
              </ProtectedRoute>
            }
          />

          <Route
            path="chart"
            element={
              <ProtectedRoute>
                <Chart />
              </ProtectedRoute>
            }
          />

          <Route
            path="table"
            element={
              <ProtectedRoute>
                <Table />
              </ProtectedRoute>
            }
          />

          {/* optional */}
          <Route path="error" element={<Error />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
