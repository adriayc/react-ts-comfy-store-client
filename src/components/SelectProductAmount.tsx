import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';

// Build warning (npm run build): This syntax is not allowed when 'erasableSyntaxOnly' is enabled.
// export enum Mode {
//   SingleProduct = 'singleProduct',
//   CartItem = 'cartItem',
// }
export const Mode = {
  SingleProduct: 'singleProduct',
  CartItem: 'cartItem',
} as const;
export type Mode = (typeof Mode)[keyof typeof Mode];

type SelectProductAmountProps = {
  // mode: Mode.SingleProduct;
  mode: typeof Mode.SingleProduct;
  amount: number;
  setAmount: React.Dispatch<React.SetStateAction<number>>;
};

type SelectCartItemAmountProps = {
  // mode: Mode.CartItem;
  mode: typeof Mode.CartItem;
  amount: number;
  setAmount: (value: number) => void;
};

function SelectProductAmount({
  mode,
  amount,
  setAmount,
}: SelectProductAmountProps | SelectCartItemAmountProps) {
  const cartItem = mode === Mode.CartItem;

  return (
    <>
      <h4 className="font-medium mb-2">Amount: </h4>
      <Select
        defaultValue={amount.toString()}
        onValueChange={(value) => setAmount(Number(value))}
      >
        <SelectTrigger className={cartItem ? 'w-[75px]' : 'w-[150px]'}>
          <SelectValue placeholder={amount} />
        </SelectTrigger>
        <SelectContent>
          {Array.from({ length: cartItem ? amount + 10 : 10 }, (_, index) => {
            const selectValue = (index + 1).toString();
            return (
              <SelectItem key={index} value={selectValue}>
                {selectValue}
              </SelectItem>
            );
          })}
        </SelectContent>
      </Select>
    </>
  );
}

export default SelectProductAmount;
