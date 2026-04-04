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

export function SecondColumn() {
  return <h4>SecondColumn</h4>;
}

export function ThirdColumn() {
  return <h4>ThirdColumn</h4>;
}

export function FourthColumn() {
  return <h4>FourthColumn</h4>;
}
