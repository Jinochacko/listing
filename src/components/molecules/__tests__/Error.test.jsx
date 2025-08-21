import { render } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { texts } from "../../../utils/constants";
import Error from "../Error";

describe("Error component tests", () => {
  it("renders the Error component", () => {
    render(<Error />);
  });

  it("renders elements inside Error component", async () => {
    const status = 404;
    const { getByText } = render(<Error status={status} />);

    expect(getByText(status)).toBeInTheDocument();
    expect(
      getByText(`${texts.errors.responseStatus} ${status}`)
    ).toBeInTheDocument();
    expect(getByText(texts.errors.tryAgain)).toBeInTheDocument();
  });
});
