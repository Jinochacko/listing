import { tags } from "../../utils/constants";

/**
 *
 * Component to render heading
 * @param {Object} props Component props. Tag (TagName) defaulted to h1.
 * @returns Functional component
 */
export const Heading = ({ content, tag: TagName = tags.h1 }) => (
  <TagName className={TagName}>{content}</TagName>
);
