import { render } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { texts } from "../../../utils/constants";
import { Text } from "../Text";

describe("Text component tests", () => {
  it("renders the Text component", () => {
    render(<Text />);
  });

  it("renders content inside Text component", async () => {
    const { getByText } = render(<Text content={texts.blogPosts} />);

    expect(getByText(texts.blogPosts)).toBeInTheDocument();
  });
});
