import { redirect, type LoaderFunction } from 'react-router-dom';
// RTK
import { useAppSelector } from '@/hook';
import type { ReduxStore } from '@/store';
// Components
import { CartTotals, CheckoutForm, SectionTitle } from '@/components';
import { toast } from 'sonner';

// Loader
export const loader =
  (store: ReduxStore): LoaderFunction =>
  async (): Promise<Response | null> => {
    const user = store.getState().userState.user;
    if (!user) {
      toast('Please login to continue');
      return redirect('/login');
    }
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
