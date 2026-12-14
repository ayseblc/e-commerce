
import api from "../../api/axios";

import {
  setCategories,
  setProductList,
  setProduct,
  setTotal,
  setFetchState,
} from "./productActions";


export const fetchProducts = (overrides = {}) => {
  return async (dispatch, getState) => {
    dispatch(setFetchState("FETCHING"));

    try {
      const {
        limit,
        offset,
        category,
        filter,
        sort,
      } = getState().product;

      const activeLimit = overrides.limit ?? limit;
      const activeOffset = overrides.offset ?? offset;
      const activeCategory = overrides.category ?? category;
      const activeFilter = overrides.filter ?? filter;
      const activeSort = overrides.sort ?? sort;

      const params = {
        limit: activeLimit,
        offset: activeOffset,
      };

      if (activeCategory) {
        params.category = activeCategory;
      }

      if (activeFilter?.trim()) {
        params.filter = activeFilter.trim();
      }

      if (activeSort) {
        params.sort = activeSort;
      }

      const response = await api.get("/products", {
        params,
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

// Einzelnes Produkt laden
export const fetchProductById = (productId) => {
  return async (dispatch) => {
    dispatch(setFetchState("FETCHING"));
    dispatch(setProduct(null));

    try {
      const response = await api.get(`/products/${productId}`);

      dispatch(setProduct(response.data));
      dispatch(setFetchState("FETCHED"));

      return response.data;
    } catch (error) {
      dispatch(setFetchState("FAILED"));
      console.error("Error fetching product:", error);
      throw error;
    }
  };
};

// Kategorien laden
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
