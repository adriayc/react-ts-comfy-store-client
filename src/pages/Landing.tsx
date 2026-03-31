import { useLoaderData, type LoaderFunction } from 'react-router-dom';
// Utils
import { customFetch, type ProductsResponse } from '@/utils';
// Components
import { FeaturedProducts, Hero } from '@/components';

const url = '/products?featured=true';

// Loader
export const loader: LoaderFunction = async (): Promise<ProductsResponse> => {
  const response = await customFetch.get<ProductsResponse>(url);
  return { ...response.data };
};

function Landing() {
  const result = useLoaderData() as ProductsResponse;
  console.log(result);

  return (
    <>
      <Hero />
      <FeaturedProducts />
    </>
  );
}

export default Landing;
