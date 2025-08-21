import { render } from "@testing-library/react";
import { describe, it, expect, vitest } from "vitest";
import Header from "../Header";
import { texts } from "../../../utils/constants";

describe("Header component tests", () => {
  it("renders the Header component", () => {
    render(<Header />);
  });

  it("renders elements inside Header component", async () => {
    const { getByText, getByRole, getAllByRole } = render(
      <Header
        listType={0}
        data={texts.layoutOptions}
        setListType={vitest.fn()}
      />
    );

    expect(getByRole("heading")).toBeInTheDocument();
    expect(getByRole("list")).toBeInTheDocument();
    expect(getByText(texts.blogPosts)).toBeInTheDocument();
    expect(getAllByRole("listitem").length).toBe(texts.layoutOptions.length);
  });
});
