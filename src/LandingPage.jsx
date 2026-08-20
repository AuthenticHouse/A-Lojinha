import { Routes, Route } from "react-router-dom"
import { NavBar } from "./components/NavBar"
import { Home } from "./routes/Home.jsx"
import { Favorite } from "./routes/Favorite.jsx"
import { Login } from "./routes/Login.jsx"
import { Register } from "./routes/Register.jsx"
import { Products } from "./routes/Products.jsx"
import { Car } from "./routes/Car.jsx"
import { NotFound } from "./routes/NotFound.jsx"

export const LandingPage = () => {
  return (
    <>
      <NavBar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="Favorite" element={<Favorite />} />
        <Route path="Login" element={<Login />} />
        <Route path="Register" element={<Register />} />
        <Route path="Products" element={<Products />} />
        <Route path="Car" element={<Car />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  )
}
