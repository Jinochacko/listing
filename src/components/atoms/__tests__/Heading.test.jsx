import { render } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { tags } from "../../../utils/constants";
import { Heading } from "../Heading";

describe("Heading component tests", () => {
  it("renders the Heading component", () => {
    render(<Heading />);
  });

  it("renders elements inside Heading component", async () => {
    const content = "Content";
    const { getByText, getByRole } = render(
      <Heading content={content} tag={tags.h1} />
    );

    expect(getByText(content)).toBeInTheDocument();
    expect(getByRole("heading")).toBeInTheDocument();
  });
});
