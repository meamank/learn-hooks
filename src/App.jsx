import { useState } from "react";
import "./App.css";
import InputBox from "./InputBox";
import useCurrencyInfo from "./hooks/useCurrencyInfo";
function App() {
  const [amount, setAmount] = useState(0);
  const [from, setFrom] = useState("usd");
  const [to, setTo] = useState("inr");
  const [convertedAmount, setConvertedAmount] = useState(0);  

  const currencyInfo = useCurrencyInfo(from);

  const options = Object.keys(currencyInfo);


  const handleConvert = () => {
    setConvertedAmount(amount * currencyInfo[to]);
  };

  const handleSwap = () => {
    setFrom(to);
    setTo(from);

    setConvertedAmount(amount);
    setAmount(convertedAmount);
  };

  return (
    <div className="flex flex-1 min-h-screen justify-center items-center bg-blue-400">
      <div className=" relative isolate aspect-video w-1/2 rounded-xl bg-white/20 shadow-lg ring-1 ring-black/5 p-8 justify-center items-center flex flex-col">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleConvert();
          }}
        >
          <InputBox
            className="w-full mb-2"
            label="From"
            currencyOptions={options}
            onAmountChange={(amount) => setAmount(amount)}
            onCurrencyChange={(currency) => setFrom(currency)}
            selectCurrency={from}
            amount={amount}
          />
          <button
            type="button"
            className="bg-blue-500 absolute top-25 right-[45%] px-4 py-2 rounded-lg border-2 border-white text-white"
            onClick={handleSwap}
          >
            swap
          </button>
          <InputBox
            className="w-full mb-4"
            label="To"
            currencyOptions={options}
            onCurrencyChange={(currency) => setTo(currency)}
            selectCurrency={to}
            amount={convertedAmount}
            amountDisabled
          />
          <button type="submit" className="w-full bg-blue-500 text-white p-6 rounded-lg" >
            {`Convert ${from.toUpperCase()} to ${to.toUpperCase()}`}
          </button>
        </form>
      </div>
    </div>
  );
}

export default App;
