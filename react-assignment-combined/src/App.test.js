import { act, render, screen, fireEvent, within } from "@testing-library/react";
import App from "./App";

const todos = [
  { id: 1, title: "done one", completed: true },
  { id: 2, title: "open one", completed: false },
  { id: 3, title: "done two", completed: true },
];

beforeEach(() => {
  global.fetch = jest.fn(() =>
    Promise.resolve({ json: () => Promise.resolve(todos) })
  );
});

test("renders header and all three exercise tabs", () => {
  render(<App />);
  expect(screen.getByRole("heading", { name: "React Exercises", level: 1 })).toBeInTheDocument();
  const tabs = within(screen.getByRole("tablist")).getAllByRole("tab");
  expect(tabs.map((t) => t.textContent)).toEqual([
    "Fibonacci",
    "Todo list",
    "Completed / Incomplete",
  ]);
});

test("Fibonacci: entering a number shows the result and Reset returns to 0", () => {
  render(<App />);
  const input = screen.getByLabelText("Fibonacci of");
  expect(input).toHaveValue(0);
  fireEvent.change(input, { target: { value: "5" } });
  expect(screen.getByTestId("fib-result")).toHaveTextContent("13");
  fireEvent.click(screen.getByRole("button", { name: "Reset" }));
  expect(input).toHaveValue(0);
  expect(screen.getByTestId("fib-result")).toHaveTextContent("1");
});

test("Fibonacci: large input does not overflow the stack", () => {
  render(<App />);
  fireEvent.change(screen.getByLabelText("Fibonacci of"), { target: { value: "500" } });
  expect(screen.getByTestId("fib-result")).not.toHaveTextContent("NaN");
});

test("Todo: adding an item shows it in the list and clears the input", () => {
  render(<App />);
  fireEvent.click(screen.getByRole("tab", { name: "Todo list" }));
  const input = screen.getByLabelText("New todo");
  fireEvent.change(input, { target: { value: "buy milk" } });
  fireEvent.click(screen.getByRole("button", { name: "Add todo" }));
  expect(screen.getByText("buy milk")).toBeInTheDocument();
  expect(input).toHaveValue("");
});

test("TodoFilter: completed and incomplete buttons show only matching items", async () => {
  render(<App />);
  fireEvent.click(screen.getByRole("tab", { name: "Completed / Incomplete" }));
  await act(async () => {
    await new Promise((r) => setTimeout(r, 0));
  });

  fireEvent.click(screen.getByRole("button", { name: "completed items" }));
  expect(await screen.findByText(/done one/)).toBeInTheDocument();
  expect(screen.getByText(/done two/)).toBeInTheDocument();
  expect(screen.queryByText(/open one/)).not.toBeInTheDocument();

  fireEvent.click(screen.getByRole("button", { name: "incomplete items" }));
  expect(screen.getByText(/open one/)).toBeInTheDocument();
  expect(screen.queryByText(/done one/)).not.toBeInTheDocument();
});
