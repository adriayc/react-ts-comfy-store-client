import { useLoaderData, type LoaderFunction } from 'react-router-dom';
// Utils
import {
  customFetch,
  formatAsDollars,
  type SingleProductResponse,
} from '@/utils';
import { useState } from 'react';

// Loader
export const loader: LoaderFunction = async ({
  params,
}): Promise<SingleProductResponse> => {
  const response = await customFetch.get<SingleProductResponse>(
    `/products/${params.id}`,
  );
  return { ...response.data };
};

function SingleProduct() {
  const { data: product } = useLoaderData() as SingleProductResponse;
  const { title, image, price, description, colors, company } =
    product.attributes;
  const dollarsAmount = formatAsDollars(price);

  const [productColor, setProductColor] = useState(colors[0]);
  const [amount, setAmount] = useState(1);

  const addToCart = () => {
    console.log('add to cart');
  };

  return <h1 className="text-4xl">SingleProduct Page</h1>;
}

export default SingleProduct;
