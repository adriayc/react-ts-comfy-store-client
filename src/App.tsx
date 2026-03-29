import { Button } from '@/components/ui/button';
// RTK
import { useAppSelector } from './hook';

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
    </>
  );
}

export default App;
