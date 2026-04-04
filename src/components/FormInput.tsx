// Components (shadcn/ui)
import { Field, FieldLabel } from './ui/field';
import { Input } from './ui/input';

type FormInputProps = {
  name: string;
  type: string;
  label?: string;
  defaultValue?: string;
};

function FormInput({ label, type, name, defaultValue }: FormInputProps) {
  return (
    <Field className="mb-2">
      <FieldLabel htmlFor={name} className="capitalize">
        {label || name}
      </FieldLabel>
      <Input
        type={type}
        name={name}
        id={name}
        defaultValue={defaultValue}
        className="bg-background"
      />
    </Field>
  );
}

export default FormInput;
