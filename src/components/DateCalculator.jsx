import { useState } from "react";
import { add, differenceInDays, format, parseISO } from "date-fns";

const initialStartDate = new Date();
const initialEndDate = add(initialStartDate, { days: 1 });

const DateCalculator = () => {
  const [startDate, setStartDate] = useState(format(initialStartDate, "yyyy-MM-dd"));
  const [endDate, setEndDate] = useState(format(initialEndDate, "yyyy-MM-dd"));
  const [result, setResult] = useState("");

  const calculateDifference = () => {
    const start = parseISO(startDate);
    const end = parseISO(endDate);
    const diff = differenceInDays(end, start);
    setResult(`Difference: ${diff} days`);
  };

  const addDays = (days) => {
    const start = parseISO(startDate);
    const newDate = add(start, { days });
    setResult(`New Date: ${format(newDate, "yyyy-MM-dd")}`);
  };


  function handleUpdateStartDate(e) {
    setStartDate(e.target.value);
  }

  function handleUpdateEndDate(e) {
    setEndDate(e.target.value);
  }

  return (
    <div>
      <h2 class="text-3xl font-bold underline">Date Calculator</h2>
      <input
        type="date"
        value={startDate}
        onChange={handleUpdateStartDate}
      />
      <input
        type="date"
        value={endDate}
        onChange={handleUpdateEndDate}
      />
      <button onClick={calculateDifference}>Calculate Difference</button>
      <button onClick={() => addDays(7)}>Add 7 Days</button>
      <p>{result}</p>
    </div>
  );
};

export default DateCalculator;
