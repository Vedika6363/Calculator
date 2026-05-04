import type { ButtonProps } from "../types";

const Button: React.FC<ButtonProps> = ({ value, onClick }) => {
  return (
    <button onClick={() => onClick(value)}>
      {value}
    </button>
  );
};

export default Button;