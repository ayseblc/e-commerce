
import api from "../../api/axios";
import { setRoles, setUser } from "./clientActions";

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
    const token = localStorage.getItem("authToken");

   
    if (!token) {
      delete api.defaults.headers.common.Authorization;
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

   
      localStorage.setItem("authToken", newToken);
      api.defaults.headers.common.Authorization = newToken;

      
      localStorage.setItem("authUser", JSON.stringify(user));
      dispatch(setUser(user));

      return user;
    } catch (error) {
   
      if (
        error.response?.status === 401 ||
        error.response?.status === 403
      ) {
        localStorage.removeItem("authToken");
        localStorage.removeItem("authUser");

        delete api.defaults.headers.common.Authorization;

        dispatch(setUser({}));
      }

      console.error("Token verification failed:", error);
      return null;
    }
  };
};
