import { Form, type ActionFunction } from 'react-router-dom';
import FormInput from './FormInput';
import SubmitBtn from './SubmitBtn';
import type { ReduxStore } from '@/store';

// Action
export const action =
  (store: ReduxStore): ActionFunction =>
  async ({ request }): Promise<null> => {
    return null;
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
