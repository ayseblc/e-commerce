
const initialState = {
  cart: [],
  payment: {},
  address: {},
};

function shoppingCartReducer(state = initialState, action) {
  switch (action.type) {
    case "SET_CART":
      return {
        ...state,
        cart: action.payload,
      };

    case "ADD_TO_CART": {
      const product = action.payload;

      const existingProduct = state.cart.find(
        (item) => item.product.id === product.id
      );

      if (existingProduct) {
        return {
          ...state,
          cart: state.cart.map((item) =>
            item.product.id === product.id
              ? { ...item, count: item.count + 1 }
              : item
          ),
        };
      }

      return {
        ...state,
        cart: [
          ...state.cart,
          {
            count: 1,
            checked: true,
            product,
          },
        ],
      };
    }

    case "REMOVE_FROM_CART":
      return {
        ...state,
        cart: state.cart.filter(
          (item) => item.product.id !== action.payload
        ),
      };

    case "INCREASE_COUNT":
      return {
        ...state,
        cart: state.cart.map((item) =>
          item.product.id === action.payload
            ? {
                ...item,
                count: item.count + 1,
              }
            : item
        ),
      };

    case "DECREASE_COUNT":
      return {
        ...state,
        cart: state.cart
          .map((item) =>
            item.product.id === action.payload
              ? {
                  ...item,
                  count: item.count - 1,
                }
              : item
          )
          .filter((item) => item.count > 0),
      };

    case "SET_CHECKED":
      return {
        ...state,
        cart: state.cart.map((item) =>
          item.product.id === action.payload
            ? {
                ...item,
                checked: !item.checked,
              }
            : item
        ),
      };

    case "SET_PAYMENT":
      return {
        ...state,
        payment: action.payload,
      };

    case "SET_ADDRESS":
      return {
        ...state,
        address: action.payload,
      };

    default:
      return state;
  }
}

export default shoppingCartReducer;
