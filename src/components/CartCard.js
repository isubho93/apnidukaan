import { useCart } from '../context/Context'
import './CartCard.css';

export const CartCard = ({ list }) => {

  const { removeFromCart } = useCart()
  const { image, name, price } = list

  return (
    <div className='cartCard'>
      <img src={image} alt={name} />
      <p className='productName'>{name}</p>
      <p className='productPrice'>₹{price}</p>
      <button onClick={() =>removeFromCart(list)}>Remove</button>
    </div>
  )
}
