import { PRODUCT_API } from "../constant/apiConstant";

// Get all products
export const getProducts = async () => {
    const res = await fetch(PRODUCT_API);
    if (!res.ok) throw new Error('Failed to fetch products');
    return res.json();
};

// Get product by ID
export const getProductById = async (id) => {
    const res = await fetch(`${PRODUCT_API}/${id}`);
    if (!res.ok) throw new Error('Product not found');
    return res.json();
};