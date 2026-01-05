import { createContext, useContext, useReducer } from 'react'
import { Reducer } from '../reducer/Reducer';

const initialState = {
  cartList: [],
  total: 0
}

const Context = createContext(initialState);

export const Provider = ({ children }) => {

  const [state, dispatch] = useReducer(Reducer, initialState);

  function addToCart(list) {
    const updatedCartList = state.cartList.concat(list);
    updateTotal(updatedCartList);

    dispatch({
      type: "ADD_TO_CART",
      payload: {
        products: updatedCartList
      }
    })
  }

  function removeFromCart(list) {
    const updatedCartList = state.cartList.filter(currentProduct => currentProduct.id !== list.id);
    updateTotal(updatedCartList);
    
    dispatch({
      type: "REMOVE_FROM_CART",
      payload: {
        products: updatedCartList
      }
    })
  }

  function updateTotal(list) {
    let totalPrice = 0;
    list.forEach(IndividualItem => {
      totalPrice = totalPrice + IndividualItem.price
    })
    dispatch({
      type: "UPDATE_TOTAL",
      payload: {
        totalPrice
      }
    })
  }

  const value = {
    cartList: state.cartList,
    total: state.total,
    addToCart,
    removeFromCart,
    updateTotal
  };

  return (
    <Context.Provider value={value}>
      {children}
    </Context.Provider>
  );
}

export const useCart = () => {
  const contextSendNextPage = useContext(Context)
  return contextSendNextPage;
}