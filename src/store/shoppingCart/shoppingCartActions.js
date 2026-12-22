
export const setCart = (cart) => ({
  type: "SET_CART",
  payload: cart,
});

export const addToCart = (product) => ({
  type: "ADD_TO_CART",
  payload: product,
});

export const removeFromCart = (productId) => ({
  type: "REMOVE_FROM_CART",
  payload: productId,
});

export const increaseCount = (productId) => ({
  type: "INCREASE_COUNT",
  payload: productId,
});

export const decreaseCount = (productId) => ({
  type: "DECREASE_COUNT",
  payload: productId,
});

export const setChecked = (productId) => ({
  type: "SET_CHECKED",
  payload: productId,
});

export const setPayment = (payment) => ({
  type: "SET_PAYMENT",
  payload: payment,
});

export const setAddress = (address) => ({
  type: "SET_ADDRESS",
  payload: address,
});
