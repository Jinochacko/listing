import { render } from "@testing-library/react";
import { describe, it, expect, vitest } from "vitest";
import { List } from "../List";
import { classNames, texts } from "../../../utils/constants";

describe("List component tests", () => {
  it("renders the List component", () => {
    render(<List items={texts.layoutOptions} />);
  });

  it("renders list items inside List component", async () => {
    const { getByRole, getAllByRole } = render(
      <List
        items={texts.layoutOptions}
        activeIndex={1}
        activeClass={classNames.active}
        onClick={vitest.fn()}
      />
    );

    expect(getByRole("list")).toBeInTheDocument();
    expect(getAllByRole("listitem").length).toBe(texts.layoutOptions.length);
  });
});
