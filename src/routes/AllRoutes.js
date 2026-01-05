import { Route, Routes } from "react-router-dom";
import { HomePage, Cart } from '../pages';

export const AllRoutes = () => {
  return (
    <>
      <Routes>
        <Route path="/" element={<HomePage/>} />
        <Route path="/cart" element={<Cart/>} />
      </Routes>
    </>
  )
}