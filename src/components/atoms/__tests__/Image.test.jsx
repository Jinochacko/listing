import { render } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { Image } from "../Image";

describe("Image component tests", () => {
  it("renders the Image component", () => {
    render(<Image />);
  });

  it("renders elements inside Image component", async () => {
    const content = "Content";
    const dummyUrl = "dummy_url";
    const { getByAltText, getByRole } = render(
      <Image alt={content} src={dummyUrl} />
    );

    expect(getByAltText(content)).toBeInTheDocument();
    expect(getByRole("img")).toBeInTheDocument();
  });
});
