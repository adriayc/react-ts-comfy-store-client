// RTK
import { useAppSelector } from '@/hook';
// Components (shadcn/ui)
import { Card, CardContent } from './ui/card';
// Components
import {
  FirstColumn,
  FourthColumn,
  SecondColumn,
  ThirdColumn,
} from './CartItemColumns';

function CartItemsList() {
  const cartItems = useAppSelector((state) => state.cartState.cartItems);

  return (
    <div>
      {cartItems.map((item) => {
        const { cartID, title, price, image, amount, company, productColor } =
          item;
        return (
          <Card key={cartID} className="p-6 mb-8">
            <CardContent className="flex flex-col flex-wrap sm:flex-row">
              <FirstColumn image={image} title={title} />
              <SecondColumn
                title={title}
                company={company}
                productColor={productColor}
              />
              <ThirdColumn amount={amount} cartID={cartID} />
              <FourthColumn price={price} />
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}

export default CartItemsList;
