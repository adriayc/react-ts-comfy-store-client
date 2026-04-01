import { useState } from 'react';
import { useLoaderData } from 'react-router-dom';
import { LayoutGrid, List } from 'lucide-react';
// Utils
import type { ProductsResponse } from '@/utils';
// Components (shadcn/ui)
import { Button } from './ui/button';
import { Separator } from './ui/separator';
// Components
import ProductsList from './ProductsList';
import ProductsGrid from './ProductsGrid';

function ProductsContainer() {
  const { meta } = useLoaderData() as ProductsResponse;
  const totalProducts = meta.pagination.total;

  const [layout, setLayout] = useState<'grid' | 'list'>('grid');

  return (
    <>
      {/* HEADER */}
      <section>
        <div className="flex justify-between items-center mt-8">
          <h4 className="font-medium">
            {totalProducts} product{totalProducts > 1 && 's'}
          </h4>
          <div className="flex gap-x-4">
            <Button
              variant={layout === 'grid' ? 'default' : 'ghost'}
              size="icon"
              onClick={() => setLayout('grid')}
            >
              <LayoutGrid />
            </Button>
            <Button
              variant={layout === 'list' ? 'default' : 'ghost'}
              size="icon"
              onClick={() => setLayout('list')}
            >
              <List />
            </Button>
          </div>
        </div>
        <Separator className="mt-4" />
      </section>
      {/* PRODUCTS */}
      <div>
        {totalProducts === 0 ? (
          <h5 className="text-2xl mt-16">
            Sorry, no products matched your search...
          </h5>
        ) : layout === 'grid' ? (
          <ProductsGrid />
        ) : (
          <ProductsList />
        )}
      </div>
    </>
  );
}

export default ProductsContainer;
