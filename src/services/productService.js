import api from "./api";

export const getProducts = async () => {
  const res = await api.get("/products?limit=0");
  return res.data.products;
};

export const getCategories = async () => {
  const res = await api.get("/products/categories");
  return res.data;
};

export const getProductsByCategory = async (category) => {
  const res = await api.get(`/products/category/${category}`);
  return res.data.products;
};
