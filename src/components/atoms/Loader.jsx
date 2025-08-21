import { texts } from "../../utils/constants";

/**
 *
 * Loader component
 * @returns Functional component
 */
export const Loader = () => (
  <div className="loader-wrapper">
    <span className="loader">{texts.loading}</span>
  </div>
);
