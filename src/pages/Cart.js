import { useTitle } from "../Hooks/useTitle"
import { CartCard } from "../components"
import { useCart } from "../context/Context";

export const Cart = () => {

  const { total, cartList } = useCart();

  useTitle("Cart");

  return (
    <main>
      <section className="cart">
        <h1>Cart Items : {cartList.length} / ₹{total}</h1>

        {cartList.map((product) => (
          <CartCard key={product.id} list={product} />
        ))}
      </section>
    </main>
  )
}