import { classNames, tags, texts } from "../../utils/constants";
import { Heading } from "../atoms/Heading";
import { List } from "../atoms/List";

/**
 *
 * Header component
 * @param {Object} props Component props object
 * @returns Functional component
 */
export const Header = ({ listType, setListType, data }) => (
  <header>
    <Heading content={texts.blogPosts} tag={tags.h2} />
    {data && (
      <List
        items={texts.layoutOptions}
        activeIndex={listType}
        activeClass={classNames.active}
        onClick={setListType}
      />
    )}
  </header>
);

export default Header;
