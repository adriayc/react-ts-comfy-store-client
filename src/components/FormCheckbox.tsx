// Components (shadcn/ui)
import { Checkbox } from './ui/checkbox';
import { Field, FieldLabel } from './ui/field';

type FormCheckboxProps = {
  name: string;
  label?: string;
  defaultValue?: string;
};

function FormCheckbox({ name, label, defaultValue }: FormCheckboxProps) {
  const defaultChecked = defaultValue === 'on' ? true : false;
  return (
    <Field
      orientation="horizontal"
      className="mb-2 flex justify-between self-end"
    >
      <FieldLabel htmlFor={name} className="capitalize">
        {label || name}
      </FieldLabel>
      <Checkbox name={name} id={name} defaultChecked={defaultChecked} />
    </Field>
  );
}

export default FormCheckbox;
