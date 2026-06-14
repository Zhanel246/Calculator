import { twMerge } from "tailwind-merge";
import { useState } from "react";

function CalculatorButton({ children, className, ...rest }) {
  return (
    <button
      className={twMerge(
        "bg-gray-100 py-5 aspect-square rounded-3xl shadow-sm text-gray-600 hover:brightness-95 hover:cursor-pointer active:brightness-90 transition-all duration-100 text-3xl",
        className
      )}
      {...rest}
    >
      {children}
    </button>
  );
}

function Calculator() {
  const [curVal, setCurVal] = useState("");
  const [prevVal, setPrevVal] = useState("");
  const [op, setOp] = useState("");

  function handleDecimalClick(i) {
    setCurVal((prev) => {
      if (i === "." && prev.includes(".")) return prev;
      return prev + i;
    });
  }

  function handleClear() {
    setCurVal("");
    setPrevVal("");
    setOp("");
  }

  function handlePercent() {
    setCurVal((prev) => (prev ? parseFloat(prev) / 100 : ""));
  }

  function handleSqrt() {
    setCurVal((prev) => (prev ? Math.sqrt(parseFloat(prev)) : ""));
  }

  function handleOp(nextOp) {
    if (!curVal) return;
    setOp(nextOp);
    setPrevVal(curVal);
    setCurVal("");
  }

  function handleEquals() {
    if (!prevVal || !curVal) return;

    let result = 0;

    if (op === "÷") {
      result = parseFloat(prevVal) / parseFloat(curVal);
    } else if (op === "x") {
      result = parseFloat(prevVal) * parseFloat(curVal);
    } else if (op === "-") {
      result = parseFloat(prevVal) - parseFloat(curVal);
    } else if (op === "+") {
      result = parseFloat(prevVal) + parseFloat(curVal);
    }

    setCurVal(String(result));
    setPrevVal("");
    setOp("");
  }

  function handleDisplay() {
    if (curVal.length === 0) return "0";
    if (curVal === ".") return "0.";
    return Number(curVal).toLocaleString();
  }

  return (
    <div className="bg-white p-5 rounded-2xl">
      <div className="bg-gray-100 p-3 text-right text-6xl rounded-xl mb-6 shadow-sm">
        {handleDisplay()}
      </div>

      <div className="grid grid-cols-4 gap-5">
        <CalculatorButton
          className="bg-red-100 text-red-400"
          onClick={handleClear}
        >
          C
        </CalculatorButton>

        <CalculatorButton onClick={handlePercent}>%</CalculatorButton>

        <CalculatorButton onClick={handleSqrt}>√</CalculatorButton>

        <CalculatorButton
          className="bg-orange-400 text-white"
          onClick={() => handleOp("÷")}
        >
          ÷
        </CalculatorButton>

        <CalculatorButton onClick={() => handleDecimalClick("1")}>
          1
        </CalculatorButton>

        <CalculatorButton onClick={() => handleDecimalClick("2")}>
          2
        </CalculatorButton>

        <CalculatorButton onClick={() => handleDecimalClick("3")}>
          3
        </CalculatorButton>

        <CalculatorButton
          className="bg-orange-400 text-white"
          onClick={() => handleOp("x")}
        >
          x
        </CalculatorButton>

        <CalculatorButton onClick={() => handleDecimalClick("4")}>
          4
        </CalculatorButton>

        <CalculatorButton onClick={() => handleDecimalClick("5")}>
          5
        </CalculatorButton>

        <CalculatorButton onClick={() => handleDecimalClick("6")}>
          6
        </CalculatorButton>

        <CalculatorButton
          className="bg-orange-400 text-white"
          onClick={() => handleOp("-")}
        >
          -
        </CalculatorButton>

        <CalculatorButton onClick={() => handleDecimalClick("7")}>
          7
        </CalculatorButton>

        <CalculatorButton onClick={() => handleDecimalClick("8")}>
          8
        </CalculatorButton>

        <CalculatorButton onClick={() => handleDecimalClick("9")}>
          9
        </CalculatorButton>

        <CalculatorButton
          className="bg-orange-400 text-white"
          onClick={() => handleOp("+")}
        >
          +
        </CalculatorButton>

        <CalculatorButton
          className="col-span-2 aspect-auto"
          onClick={() => handleDecimalClick("0")}
        >
          0
        </CalculatorButton>

        <CalculatorButton onClick={() => handleDecimalClick(".")}>
          .
        </CalculatorButton>

        <CalculatorButton
          className="bg-green-400 text-white"
          onClick={handleEquals}
        >
          =
        </CalculatorButton>
      </div>
    </div>
  );
}

function App() {
  return (
    <div className="bg-linear-to-br from-slate-800 to-slate-950 h-dvh w-full flex items-center justify-center">
      <Calculator />
    </div>
  );
}

export default App;