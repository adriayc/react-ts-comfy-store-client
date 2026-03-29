import { Button } from '@/components/ui/button';

function App() {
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
