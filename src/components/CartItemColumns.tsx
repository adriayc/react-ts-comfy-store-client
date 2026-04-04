// RTK
import { useAppDispatch } from '@/hook';
import { editItem, removeItem } from '@/features/cart/cartSlice';
// Utils
import { formatAsDollars } from '@/utils';
// Types
import { Mode } from './SelectProductAmount';
// Components (shadcn/ui)
import { Button } from './ui/button';
// Components
import SelectProductAmount from './SelectProductAmount';

export function FirstColumn({
  title,
  image,
}: {
  title: string;
  image: string;
}) {
  return (
    <img
      src={image}
      alt={title}
      className="w-24 h-24 sm:w-32 sm:h-32 rounded-lg object-cover"
    />
  );
}

export function SecondColumn({
  title,
  company,
  productColor,
}: {
  title: string;
  company: string;
  productColor: string;
}) {
  return (
    <div className="sm:ml-4 md:ml-12 sm:w-48">
      <h3 className="capitalize font-medium">{title}</h3>
      <h4 className="mt-2 capitalize text-sm">{company}</h4>
      <p className="mt-4 text-sm capitalize flex items-center gap-x-2">
        color:
        <span
          style={{
            width: '15px',
            height: '15px',
            borderRadius: '50%',
            background: productColor,
          }}
        ></span>
      </p>
    </div>
  );
}

export function ThirdColumn({
  amount,
  cartID,
}: {
  amount: number;
  cartID: string;
}) {
  const dispatch = useAppDispatch();

  const removeItemFromCart = () => {
    dispatch(removeItem(cartID));
  };

  const setAmount = (value: number) => {
    dispatch(editItem({ cartID, amount: value }));
  };

  return (
    <div>
      <SelectProductAmount
        amount={amount}
        setAmount={setAmount}
        mode={Mode.CartItem}
      />
      <Button variant="link" className="-ml-2" onClick={removeItemFromCart}>
        remove
      </Button>
    </div>
  );
}

export function FourthColumn({ price }: { price: string }) {
  return <p className="font-medium sm:ml-auto">{formatAsDollars(price)}</p>;
}
