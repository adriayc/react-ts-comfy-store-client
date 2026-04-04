// Components (shadcn/ui)
import { Field, FieldLabel } from './ui/field';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';

type SelectInputProps = {
  name: string;
  label?: string;
  options: string[];
  defaultValue?: string;
};

function FormSelect({ label, name, options, defaultValue }: SelectInputProps) {
  return (
    <Field className="mb-2">
      <FieldLabel htmlFor={name} className="capitalize">
        {label || name}
      </FieldLabel>
      <Select name={name} defaultValue={defaultValue || options[0]}>
        <SelectTrigger id={name} className="w-full">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {options.map((item) => {
            return (
              <SelectItem key={item} value={item}>
                {item}
              </SelectItem>
            );
          })}
        </SelectContent>
      </Select>
    </Field>
  );
}

export default FormSelect;
