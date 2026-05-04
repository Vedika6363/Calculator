export type ButtonProps = {
  value: string;
  onClick: (value: string) => void;
};

export type DisplayProps = {
  input: string;
  result: string | number;
};

export type HistoryProps = {
  history: string[];
};