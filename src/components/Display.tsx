import type { DisplayProps } from "../types";

const Display: React.FC<DisplayProps> = ({ input, result }) => {
  return (
    <div>
      <h2>{input || "0"}</h2>
      <h3>{result}</h3>
    </div>
  );
};

export default Display;