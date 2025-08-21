import { render, screen, within } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import Listing from "../Listing";
import { texts } from "../../utils/constants";

describe("Listing component tests", () => {
  it("renders the Listing component", () => {
    render(<Listing />);
  });

  it("renders loader inside Listing component", () => {
    render(<Listing isLoading={true} />);

    expect(screen.getByText(texts.loading)).toBeInTheDocument();
  });

  it("renders error component inside Listing component", () => {
    render(<Listing error={404} />);

    expect(screen.getByText("404")).toBeInTheDocument();
    expect(
      screen.getByText(`${texts.errors.responseStatus} 404`)
    ).toBeInTheDocument();
    expect(screen.getByText(texts.errors.tryAgain)).toBeInTheDocument();
  });

  it("render the cards inside Listing component", async () => {
    const items = [
      { id: 1, title: "Title 1", body: "Body 1" },
      { id: 2, title: "Title 2", body: "Body 2" },
      { id: 3, title: "Title 3", body: "Body 3" },
      { id: 4, title: "Title 4", body: "Body 4" },
    ];

    const { getAllByRole } = render(<Listing data={items} />);

    const cardItems = getAllByRole("carditem");
    expect(cardItems).toHaveLength(items.length);

    cardItems.forEach((item, index) => {
      const { getByText, getByRole } = within(item);
      const { title, body } = items[index];
      expect(getByRole("img")).toBeInTheDocument();
      expect(getByText(title)).toBeInTheDocument();
      expect(getByText(body)).toBeInTheDocument();
    });
  });
});
