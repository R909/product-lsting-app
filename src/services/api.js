const BASE_URL = "https://api.freeapi.app/api/v1/public/randomproducts";

export const fetchProducts = async () => {
  const res = await fetch(BASE_URL);
  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || "Failed to fetch products");
  }

  return data;
};