import { useState, useMemo } from "react";

const MAX_INPUT = 1000;

// Same sequence as the original exercise (fib(n <= 0) = 1), computed
// iteratively so large inputs cannot blow the call stack.
export function fibonacci(n) {
  if (n <= 0) return 1;
  let prev = 1; // fib(-1)
  let curr = 1; // fib(0)
  for (let i = 1; i <= n; i++) {
    [prev, curr] = [curr, prev + curr];
  }
  return curr;
}

export default function Fibonacci() {
  const [number, setNumber] = useState(0);
  const result = useMemo(() => fibonacci(number), [number]);
  const onChange = (event) => {
    const value = Math.floor(Number(event.target.value));
    setNumber(Number.isFinite(value) ? Math.min(Math.max(value, 0), MAX_INPUT) : 0);
  };
  return (
    <section className="fibonacci">
      <h2>Fibonacci</h2>
      <label htmlFor="fib-input">Fibonacci of</label>
      <div className="row">
        <input
          id="fib-input"
          type="number"
          min="0"
          max={MAX_INPUT}
          value={number}
          onChange={onChange}
        />
        <button type="button" className="secondary" onClick={() => setNumber(0)}>
          Reset
        </button>
      </div>
      <p className="result">
        Result: <strong data-testid="fib-result">{result}</strong>
      </p>
    </section>
  );
}
