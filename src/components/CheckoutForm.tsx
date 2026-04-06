import { Form, redirect, type ActionFunction } from 'react-router-dom';
import FormInput from './FormInput';
import SubmitBtn from './SubmitBtn';
import type { ReduxStore } from '@/store';
import { toast } from 'sonner';
import { customFetch, formatAsDollars, type Checkout } from '@/utils';
import { clearCart } from '@/features/cart/cartSlice';

// Action
export const action =
  (store: ReduxStore): ActionFunction =>
  async ({ request }): Promise<Response | null> => {
    const formData = await request.formData();
    const name = formData.get('name') as string;
    const address = formData.get('address') as string;
    if (!name || !address) {
      toast('please fill out all fields');
      return null;
    }

    const user = store.getState().userState.user;
    if (!user) {
      toast('please login to place an order');
      return redirect('/login');
    }

    const { cartItems, orderTotal, numItemsInCart } =
      store.getState().cartState;
    const info: Checkout = {
      name,
      address,
      chargeTotal: orderTotal,
      orderTotal: formatAsDollars(orderTotal),
      cartItems,
      numItemsInCart,
    };

    try {
      const result = await customFetch.post(
        '/orders',
        { data: info },
        {
          headers: {
            Authorization: `Bearer ${user.jwt}`,
          },
        },
      );
      console.log(result);
      store.dispatch(clearCart());
      toast('order placed ');
      return redirect('/orders');
    } catch (error) {
      // console.log(error);
      toast('order failed');
      return null;
    }
  };

function CheckoutForm() {
  return (
    <Form method="post" className="flex flex-col gap-y-4">
      <h4 className="font-medium text-xl mb-4">Shipping Information</h4>
      <FormInput type="text" name="name" label="first name" />
      <FormInput type="text" name="address" label="address" />
      {/* BUTTON */}
      <SubmitBtn text="Place Your Order" className="mt-4" />
    </Form>
  );
}

export default CheckoutForm;
