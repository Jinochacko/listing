import { render } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { texts } from "../../../utils/constants";
import { Loader } from "../Loader";

describe("Loader component tests", () => {
  it("renders the Loader component", () => {
    render(<Loader />);
  });

  it("renders elements inside Loader component", async () => {
    const { getByText } = render(<Loader />);

    expect(getByText(texts.loading)).toBeInTheDocument();
  });
});
