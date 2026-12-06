
import api from "../../api/axios";
import { setRoles } from "./clientActions";

let rolesRequest = null;

export const fetchRoles = () => {
  return async (dispatch, getState) => {
    const existingRoles = getState().client.roles;

    // Rollen nicht erneut laden, wenn sie bereits vorhanden sind
    if (existingRoles.length > 0) {
      return existingRoles;
    }

    // Verhindert doppelte Requests, z. B. durch React StrictMode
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
