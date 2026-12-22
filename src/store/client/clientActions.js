
export const setUser = (user) => ({
  type: "SET_USER",
  payload: user,
});

export const setRoles = (roles) => ({
  type: "SET_ROLES",
  payload: roles,
});

export const setAddressList = (addresses) => ({
  type: "SET_ADDRESS_LIST",
  payload: addresses,
});

export const addAddress = (address) => ({
  type: "ADD_ADDRESS",
  payload: address,
});

export const updateAddress = (address) => ({
  type: "UPDATE_ADDRESS",
  payload: address,
});

export const deleteAddress = (addressId) => ({
  type: "DELETE_ADDRESS",
  payload: addressId,
});

export const setTheme = (theme) => ({
  type: "SET_THEME",
  payload: theme,
});

export const setLanguage = (language) => ({
  type: "SET_LANGUAGE",
  payload: language,
});
