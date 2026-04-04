import type { LoaderFunction } from 'react-router-dom';
// Utils
import { customFetch, type ProductsResponse } from '@/utils';
// Components
import { Filters, PaginationContainer, ProductsContainer } from '@/components';

const url = '/products';

// Loader
export const loader: LoaderFunction = async ({
  request,
}): Promise<ProductsResponse> => {
  const params = Object.fromEntries([
    ...new URL(request.url).searchParams.entries(),
  ]);

  const response = await customFetch.get<ProductsResponse>(url, {
    params,
  });
  return { ...response.data };
};

function Products() {
  return (
    <>
      <Filters />
      <ProductsContainer />
      <PaginationContainer />
    </>
  );
}

export default Products;
