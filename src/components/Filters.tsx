import { Form, Link, useLoaderData } from 'react-router-dom';
// Utils
import type { ProductsResponseWithParams } from '@/utils';
// Components (shadcn/ui)
import { Input } from './ui/input';
import { Button } from './ui/button';
import { Field, FieldLabel } from './ui/field';

function Filters() {
  const { params } = useLoaderData() as ProductsResponseWithParams;
  const { search } = params;

  return (
    <Form className="border rounded-md px-8 py-4 grid gap-x-4 gap-y-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 items-center">
      <Field className="mb-2">
        <FieldLabel htmlFor="search">Search Product</FieldLabel>
        <Input type="search" name="search" id="search" defaultValue={search} />
      </Field>
      <Button type="submit" size="sm" className="self-end mb-2">
        Search
      </Button>
      <Button
        type="button"
        asChild
        size="sm"
        variant="outline"
        className="self-end mb-2"
      >
        <Link to="/products">reset</Link>
      </Button>
    </Form>
  );
}

export default Filters;
