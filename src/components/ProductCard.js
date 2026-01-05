import { useEffect, useState } from 'react';
import { useCart } from '../context/Context'
import './ProductCard.css';

export const ProductCard = ({ list }) => {

  const [isInCart, setIsInCart] = useState(false);
  const { cartList, addToCart, removeFromCart } = useCart();
  const { id, image, name, price } = list

  useEffect(() => {
    const isProductInCart = cartList.find(individualCartItem => individualCartItem.id === id);
    if (isProductInCart) {
      setIsInCart(true);
    }
    else {
      setIsInCart(false);
    }
  }, [cartList, id])

  return (
    <div className="productCard">
      <img src={image} alt="name" />
      <p className="name">{name}</p>
      <div className="action">
        <p>₹{price}</p>
        {isInCart ?
          (<button className='remove' onClick={() => removeFromCart(list)}>Remove</button>) :
          (<button onClick={() => addToCart(list)}>Add To Cart</button>)
        }
      </div>
    </div>
  )
}