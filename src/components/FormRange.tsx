import { useState } from 'react';
// Utils
import { formatAsDollars } from '@/utils';
// Components (shadcn/ui)
import { Slider } from './ui/slider';
import { Field, FieldLabel } from './ui/field';

type FormRangeProps = {
  name: string;
  label?: string;
  defaultValue?: string;
};

function FormRange({ name, label, defaultValue }: FormRangeProps) {
  const step = 1000;
  const maxPrice = 100000;
  const defaultPrice = defaultValue ? Number(defaultValue) : maxPrice;
  const [selectedPrice, setSelectedPrice] = useState(defaultPrice);
  return (
    <Field className="mb-2">
      <FieldLabel htmlFor={name} className="capitalize flex justify-between">
        {label || name}
        <span>{formatAsDollars(selectedPrice)}</span>
      </FieldLabel>
      <Slider
        name={name}
        id={name}
        step={step}
        max={maxPrice}
        defaultValue={[selectedPrice]}
        onValueChange={(value) => setSelectedPrice(value[0])}
        className="mt-2"
      />
    </Field>
  );
}

export default FormRange;
