
import api from "../../api/axios";

import {
  setCategories,
  setProductList,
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

      // Direkte Werte haben Vorrang vor dem Redux State
      const activeCategory = overrides.category ?? category;
      const activeFilter = overrides.filter ?? filter;
      const activeSort = overrides.sort ?? sort;

      const params = {
        limit,
        offset,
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
