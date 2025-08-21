import { render } from "@testing-library/react";
import { describe, it } from "vitest";
import App from "./App";

describe("App component tests", () => {
  it("renders the App component", () => {
    render(<App />);
  });
});
