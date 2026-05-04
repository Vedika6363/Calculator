import { useState, useEffect } from "react";
import { calculate } from "../utils/calculate";

const buttons = [
   "C","⌫","(",")",
  "7","8","9","/",
  "4","5","6","*",
  "1","2","3","-",
  "0",".","%","+",
  "^","="
];

const Calculator: React.FC = () => {
  const [input, setInput] = useState<string>("");
  const [result, setResult] = useState<string | number>("");
  const [history, setHistory] = useState<string[]>([]);
  const [dark, setDark] = useState<boolean>(true);
  const [showHistory, setShowHistory] = useState<boolean>(false);

  const handleClick = (value: string) => {
    if (value === "C") {
      setInput("");
      setResult("");
      return;
    }

    if (value === "=") {
      const res = calculate(input);
      setResult(res);
      setHistory((prev) => [...prev, `${input} = ${res}`]);
      setInput(String(res));
      return;
    }

    if (value === "⌫") {
      setInput((prev) => prev.slice(0, -1));
      return;
    }

    const operators = ["+", "-", "*", "/", "^"];

    if (operators.includes(value)) {
    const lastChar = input.slice(-1);
    if (operators.includes(lastChar)) return;
    }

    setInput((prev) => prev + value);
  };

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (!isNaN(Number(e.key)) || "+-*/.".includes(e.key)) {
        setInput((prev) => prev + e.key);
      } else if (e.key === "Enter") {
        handleClick("=");
      } else if (e.key === "Backspace") {
        handleClick("⌫");
      }
    };

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  const getButtonStyle = (btn: string) => {
    if (btn === "=") return "bg-orange-500 hover:bg-orange-600 text-white col-span-2";
    if (btn === "C") return "bg-red-500 hover:bg-red-600 text-white";
    if (btn === "⌫") return "bg-gray-500 hover:bg-gray-600 text-white";
    if ("+-*/".includes(btn)) return "bg-orange-400 hover:bg-orange-500 text-white";

    return dark
      ? "bg-gray-700 hover:bg-gray-600 text-white"
      : "bg-gray-200 hover:bg-gray-300 text-black";
  };

  return (
    <div className={`min-h-screen flex items-center justify-center ${
      dark 
        ? "bg-gradient-to-br from-black via-gray-900 to-gray-800"
        : "bg-gradient-to-br from-gray-200 to-gray-400"
    }`}>

      {/* 🌙 Toggle Button */}
      <button
        onClick={() => setDark(!dark)}
        className="absolute top-5 right-5 px-3 py-1 rounded bg-gray-700 text-white"
      >
        {dark ? "Light" : "Dark"}
      </button>

      <button
        onClick={() => setShowHistory(true)}
        className="absolute top-5 left-5 px-3 py-1 rounded bg-blue-500 text-white"
        >
        History
      </button>

      <div className="flex gap-4">

        {/* 📱 Calculator */}
        <div className={`w-[420px] backdrop-blur-lg ${
          dark 
            ? "bg-white/10 text-white" 
            : "bg-white/70 text-black"
        } rounded-3xl shadow-2xl p-4`}>

          {/* 📺 Display */}
          <div className={`text-right p-5 rounded-2xl mb-4 ${
            dark ? "bg-black text-white" : "bg-gray-100 text-black"
          }`}>
            <div className="text-gray-400 text-sm">{input || "0"}</div>
            <div className="text-3xl font-bold">{result || "0"}</div>
          </div>

          {/* 🔘 Buttons */}
          <div className="grid grid-cols-4 gap-2">
            {buttons.map((btn, index) => (
              <button
                key={index}
                onClick={() => handleClick(btn)}
                className={`
                  flex items-center justify-center
                  h-14 text-xl font-semibold
                  rounded-full shadow-md
                  transition-all active:scale-95
                  ${getButtonStyle(btn)}
                  ${btn === "=" ? "col-span-1" : ""}
                `}
              >
                {btn}
              </button>
            ))}
          </div>
            {showHistory && (
  <div className="fixed inset-0 bg-black/50 flex justify-end z-50">

    {/* 📜 PANEL */}
    <div className={`w-[300px] h-full p-4 ${
      dark ? "bg-gray-900 text-white" : "bg-white text-black"
    }`}>

      {/* Header */}
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg">History</h3>

        <button
          onClick={() => setShowHistory(false)}
          className="text-red-400"
        >
          ✕
        </button>
      </div>

      {/* History List */}
      {history.length === 0 ? (
        <p className="text-gray-400 text-sm">No history yet</p>
      ) : (
        history.map((item, index) => (
          <div
            key={index}
            onClick={() => {
              setInput(item.split("=")[0].trim());
              setShowHistory(false);
            }}
            className="text-sm p-2 rounded hover:bg-gray-500/20 cursor-pointer"
          >
            {item}
          </div>
        ))
      )}
    </div>
  </div>
)}
        </div>

      </div>
    </div>
  );
};

export default Calculator;