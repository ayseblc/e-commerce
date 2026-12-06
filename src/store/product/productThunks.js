
import api from "../../api/axios";

import {
  setCategories,
  setProductList,
  setTotal,
  setFetchState,
} from "./productActions";


export const fetchProducts = () => {
  return async (dispatch, getState) => {
    dispatch(setFetchState("FETCHING"));

    try {
      const { limit, offset, filter } = getState().product;

      const response = await api.get("/products", {
        params: {
          limit,
          offset,
          ...(filter ? { filter } : {}),
        },
      });

      const products = response.data.products ?? response.data;

      dispatch(setProductList(products));
      dispatch(setTotal(response.data.total ?? products.length));
      dispatch(setFetchState("FETCHED"));

      return products;
    } catch (error) {
      dispatch(setFetchState("FAILED"));
      console.error("Error fetching products:", error);
      throw error;
    }
  };
};


export const fetchCategories = () => {
  return async (dispatch) => {
    try {
      const response = await api.get("/categories");

      dispatch(setCategories(response.data));

      return response.data;
    } catch (error) {
      console.error("Error fetching categories:", error);
      throw error;
    }
  };
};
