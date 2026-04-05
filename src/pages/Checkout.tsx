import type { LoaderFunction } from 'react-router-dom';
// RTK
import { useAppSelector } from '@/hook';
import type { ReduxStore } from '@/store';
// Components
import { CartTotals, CheckoutForm, SectionTitle } from '@/components';

// Loader
export const loader =
  (store: ReduxStore): LoaderFunction =>
  async (): Promise<null> => {
    console.log(store);
    return null;
  };

function Checkout() {
  const cartTotal = useAppSelector((state) => state.cartState.cartTotal);

  if (cartTotal === 0) {
    return <SectionTitle text="Your cart is empty" />;
  }
  return (
    <>
      <SectionTitle text="Place you order" />
      <div className="mt-8 grid gap-8 md:grid-cols-2 items-start">
        <CheckoutForm />
        <CartTotals />
      </div>
    </>
  );
}

export default Checkout;
