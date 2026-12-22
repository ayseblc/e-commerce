
import api from "../../api/axios";
import {
  setRoles,
  setUser,
  setAddressList,
} from "./clientActions";

let rolesRequest = null;

export const fetchRoles = () => {
  return async (dispatch, getState) => {
    const existingRoles = getState().client.roles;

    if (existingRoles.length > 0) {
      return existingRoles;
    }

    if (rolesRequest) {
      return rolesRequest;
    }

    rolesRequest = api
      .get("/roles")
      .then((response) => {
        dispatch(setRoles(response.data));
        return response.data;
      })
      .finally(() => {
        rolesRequest = null;
      });

    return rolesRequest;
  };
};

export const loginUser = ({ email, password, rememberMe }) => {
  return async (dispatch) => {
    const response = await api.post("/login", {
      email,
      password,
    });

    const { token, name, role_id } = response.data;

    if (!token) {
      throw new Error("No authentication token received.");
    }

    const user = {
      name,
      email: response.data.email ?? email,
      role_id,
    };

    localStorage.removeItem("authToken");
    localStorage.removeItem("authUser");
    sessionStorage.removeItem("authToken");
    sessionStorage.removeItem("authUser");

    const storage = rememberMe ? localStorage : sessionStorage;

    storage.setItem("authToken", token);
    storage.setItem("authUser", JSON.stringify(user));

    api.defaults.headers.common.Authorization = token;

    dispatch(setUser(user));

    return user;
  };
};

export const verifyToken = () => {
  return async (dispatch) => {
    const token =
      localStorage.getItem("authToken") ||
      sessionStorage.getItem("authToken");

    if (!token) {
      delete api.defaults.headers.common.Authorization;
      dispatch(setUser({}));
      return null;
    }

    api.defaults.headers.common.Authorization = token;

    try {
      const response = await api.get("/verify");

      const user = response.data.user ?? response.data;
      const newToken = response.data.token ?? token;

      if (!user || !user.email) {
        throw new Error("Invalid user response.");
      }

      const storage = localStorage.getItem("authToken")
        ? localStorage
        : sessionStorage;

      storage.setItem("authToken", newToken);
      storage.setItem("authUser", JSON.stringify(user));

      api.defaults.headers.common.Authorization = newToken;

      dispatch(setUser(user));

      return user;
    } catch (error) {
      if (
        error.response?.status === 401 ||
        error.response?.status === 403
      ) {
        localStorage.removeItem("authToken");
        localStorage.removeItem("authUser");
        sessionStorage.removeItem("authToken");
        sessionStorage.removeItem("authUser");

        delete api.defaults.headers.common.Authorization;
        dispatch(setUser({}));
      }

      console.error("Token verification failed:", error);
      return null;
    }
  };
};

// GET: Gespeicherte Adressen laden
export const fetchAddresses = () => {
  return async (dispatch) => {
    const response = await api.get("/user/address");

    const addresses = Array.isArray(response.data)
      ? response.data
      : response.data.addresses ?? response.data.addressList ?? [];

    dispatch(setAddressList(addresses));

    return addresses;
  };
};

// POST: Neue Adresse erstellen
export const createAddress = (addressData) => {
  return async (dispatch) => {
    const response = await api.post(
      "/user/address",
      addressData
    );

    await dispatch(fetchAddresses());

    return response.data;
  };
};

// PUT: Bestehende Adresse aktualisieren
export const editAddress = (addressData) => {
  return async (dispatch) => {
    const response = await api.put(
      "/user/address",
      addressData
    );

    await dispatch(fetchAddresses());

    return response.data;
  };
};

// DELETE: Adresse löschen
export const removeAddress = (addressId) => {
  return async (dispatch) => {
    const response = await api.delete(
      `/user/address/${addressId}`
    );

    await dispatch(fetchAddresses());

    return response.data;
  };
};
