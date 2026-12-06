
import { createStore, combineReducers, applyMiddleware } from "redux";
import { thunk } from "redux-thunk";
import { createLogger } from "redux-logger";

import clientReducer from "./client/clientReducer";
import productReducer from "./product/productReducer";
import shoppingCartReducer from "./shoppingCart/shoppingCartReducer";

const logger = createLogger();

const rootReducer = combineReducers({
  client: clientReducer,
  product: productReducer,
  shoppingCart: shoppingCartReducer,
});

const store = createStore(
  rootReducer,
  applyMiddleware(thunk, logger)
);

export default store;
