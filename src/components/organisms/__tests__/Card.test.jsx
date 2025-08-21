import { render } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import Card from "../Card";

describe("Card component tests", () => {
  it("renders the Card component", () => {
    render(<Card />);
  });

  it("renders elements inside Card component", async () => {
    const title = "Title";
    const content = "Content";
    const thumbnail = "img url";
    const { getByText, getByRole } = render(
      <Card title={title} content={content} thumbnail={thumbnail} />
    );

    expect(getByRole("img")).toBeInTheDocument();
    expect(getByText(title)).toBeInTheDocument();
    expect(getByText(content)).toBeInTheDocument();
  });
});
