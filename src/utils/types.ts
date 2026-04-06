// Products
export type ProductsResponse = {
  data: Product[];
  meta: ProductsMeta;
};

export type Product = {
  id: number;
  attributes: {
    title: string;
    company: string;
    description: string;
    featured: boolean;
    category: string;
    image: string;
    price: string;
    shipping: boolean;
    colors: string[];
    createdAt: string;
    updatedAt: string;
    publishedAt: string;
  };
};

export type ProductsMeta = {
  pagination: Pagination;
  categories: string[];
  companies: string[];
};

export type Pagination = {
  page: number;
  pageSize: number;
  pageCount: number;
  total: number;
};

export type Params = {
  search?: string;
  category?: string;
  company?: string;
  order?: string;
  price?: string;
  shipping?: string;
  page?: number;
};

export type ProductsResponseWithParams = ProductsResponse & { params: Params };

// Single Product
export type SingleProductResponse = {
  data: Product;
  // meta: {}; // Warning (Empty object)
  meta: object;
};

// Cart
export type CartItem = {
  cartID: string;
  productID: number;
  image: string;
  title: string;
  price: string;
  amount: number;
  productColor: string;
  company: string;
};

export type CartState = {
  cartItems: CartItem[];
  numItemsInCart: number;
  cartTotal: number;
  shipping: number;
  tax: number;
  orderTotal: number;
};

// Checkout
export type Checkout = {
  name: string;
  address: string;
  chargeTotal: number;
  orderTotal: string;
  cartItems: CartItem[];
  numItemsInCart: number;
};

// Orders
export type OrdersResponse = {
  data: Order[];
  meta: OrdersMeta;
};

export type Order = {
  id: number;
  attributes: {
    name: string;
    address: string;
    cartItems: CartItem[];
    numItemsInCart: number;
    orderTotal: string;
    publishedAt: string;
    createdAt: string;
    updatedAt: string;
  };
};

export type OrdersMeta = {
  pagination: Pagination;
};
