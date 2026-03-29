import { Button } from '@/components/ui/button';
// RTK
import { useAppSelector } from './hook';
// Pages
import {
  HomeLayout,
  Landing,
  Error,
  Products,
  SingleProduct,
  Cart,
  About,
  Register,
  Login,
  Checkout,
  Orders,
} from './pages';

function App() {
  const { name } = useAppSelector((state) => state.userState);
  console.log(name);

  return (
    <>
      <h1 className="text-7xl fond-bold">Comfy Store - TypeScript</h1>
      <Button
        variant="destructive"
        size="lg"
        onClick={() => console.log('it worked!!!')}
      >
        Click me
      </Button>
      <Cart />
    </>
  );
}

export default App;
