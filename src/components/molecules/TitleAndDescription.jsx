import { tags } from "../../utils/constants";
import { Heading } from "../atoms/Heading";
import { Text } from "../atoms/Text";

/**
 *
 * Component to render title and description
 * @param {Object} props Component props
 * @returns Functional component
 */
export const TitleAndDescription = ({
  title,
  description,
  wrapperClass = "",
}) => (
  <div className={wrapperClass}>
    <Heading tag={tags.h3} content={title} />
    <Text content={description} />
  </div>
);
