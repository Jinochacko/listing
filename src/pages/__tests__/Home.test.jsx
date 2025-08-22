import { render, waitFor } from "@testing-library/react";
import { describe, it, expect, vitest } from "vitest";
import Home from "../Home";
import { texts } from "../../utils/constants";

const mock = { data: null, isLoading: false, error: null };
vitest.mock("../../hooks/useFetchApi", () => ({
  useFetchApi: () => {
    return mock;
  },
}));

describe("Home component tests", () => {
  it("renders the Home component", () => {
    render(<Home />);
  });

  it("renders loader the Home component", () => {
    mock.isLoading = true;
    const { getByText } = render(<Home />);

    expect(getByText(texts.loading)).toBeInTheDocument();
  });

  it("renders cards inside Home component with mock API data", async () => {
    mock.data = [
      { id: 1, title: "Title 1", body: "Body 1" },
      { id: 2, title: "Title 2", body: "Body 2" },
      { id: 3, title: "Title 3", body: "Body 3" },
      { id: 4, title: "Title 4", body: "Body 4" },
    ];
    mock.isLoading = false;
    const { queryAllByRole } = render(<Home />);

    await waitFor(() => {
      expect(queryAllByRole("carditem").length).toBeGreaterThan(1);
      expect(queryAllByRole("carditem").length).toBe(mock.data.length);
    });
  });
});
