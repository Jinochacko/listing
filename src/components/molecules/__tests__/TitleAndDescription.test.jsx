import { render } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { TitleAndDescription } from "../TitleAndDescription";

describe("TitleAndDescription component tests", () => {
  it("renders the TitleAndDescription component", () => {
    render(<TitleAndDescription />);
  });

  it("renders elements inside TitleAndDescription component", async () => {
    const title = "Title";
    const description = "Description";
    const { getByText } = render(
      <TitleAndDescription title={title} description={description} />
    );

    expect(getByText(title)).toBeInTheDocument();
    expect(getByText(description)).toBeInTheDocument();
  });
});
