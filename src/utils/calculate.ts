import { evaluate } from "mathjs";

export const calculate = (expression: string): string | number => {
  try {
    const formatted = expression.replace(/(\d+)%/g, "($1/100)");
    return evaluate(formatted);
  } catch (error) {
    return "Error";
  }
};