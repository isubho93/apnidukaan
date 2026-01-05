export const Reducer = (state, action) => {
  const { type, payload } = action;

  switch (type) {
    case "ADD_TO_CART":
      return { ...state, cartList: payload.products }

    case "REMOVE_FROM_CART":
      return { ...state, cartList: payload.products }

    case "UPDATE_TOTAL":
      return { ...state, total: payload.totalPrice }

    default:
      throw new Error("No error found in Reducer");
  }
}
