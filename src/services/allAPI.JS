import commonAPI from "./commonAPI"
import serverURL from "./serverUrl"

// ================== CREATE MENU / ITEM ==================
export const createMenuAPI = async (data) => {
  return await commonAPI("POST", `${serverURL}/menus`, data);
};

// ================== GET MENU TREE (SIDEBAR) ==================
export const getMenuTreeAPI = async () => {
  return await commonAPI("GET", `${serverURL}/menus/tree`, "");
};

// ================== GET MENU DETAILS (CLICK MENU) ==================
export const getMenuDetailsAPI = async (id) => {
  return await commonAPI("GET", `${serverURL}/menus/${id}`, "");
};

// ================== UPDATE MENU / ITEM ==================
export const updateMenuAPI = async (id, data) => {
  return await commonAPI("PUT", `${serverURL}/menus/${id}`, data);
};

// ================== DELETE MENU ==================
export const deleteMenuAPI = async (id) => {
  return await commonAPI("DELETE", `${serverURL}/menus/${id}`, "");
};