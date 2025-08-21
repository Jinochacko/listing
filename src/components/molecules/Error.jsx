import { texts } from "../../utils/constants";
import { Heading } from "../atoms/Heading";
import { Text } from "../atoms/Text";

/**
 *
 * Error display component
 * @param {Object} props Component props
 * @returns Functional component
 */
export const Error = ({ status }) => (
  <section className="error">
    <Heading content={status} />
    <Text content={`${texts.errors.responseStatus} ${status}`} />
    <Text content={texts.errors.tryAgain} />
  </section>
);

export default Error;
