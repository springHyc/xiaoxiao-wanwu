export type DateFieldProps = {
  value: string;
  label: string;
  initial: string;
  min?: string;
  max?: string;
  onChange: (date: string) => void;
};
