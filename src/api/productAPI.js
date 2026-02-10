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

// Get catogary list
export const getCatogaryList = async (id) => {
    const res = await fetch(`${PRODUCT_API}/category-list`);
    if (!res.ok) throw new Error('Failed to fetch category list');
    return res.json();
};

// Get catogary wise product
export const getCatogaryWiseProducts = async (category) => {
    console.log(category);
    const res = await fetch(`${PRODUCT_API}/category/${category}`);
    if (!res.ok) throw new Error('Failed to fetch category list');
    return res.json();
};