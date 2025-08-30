import { Route, Routes } from "react-router-dom"
import MainLayout from "./layouts/MainLayout"
import { Dashboard, ManagementInsumos } from "./pages"
import { Suppliers } from "./pages/Suppliers"
import { Orders } from "./pages/Orders"
import { Statics } from "./pages/Statics"

function App() {
  return (
    <Routes>
      <Route path="/" element={<MainLayout />}>
        <Route index element={<Dashboard />}/>
        <Route index element={<ManagementInsumos />}/>
        <Route index element={<Suppliers />}/>
        <Route index element={<Orders />}/>
        <Route index element={<Statics />}/>
      </Route>
    </Routes>
  )
}

export default App
