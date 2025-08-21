/**
 *
 * Component to render list
 * @param {Object} props Component props
 * @returns Funtional component
 */
export const List = ({ items, activeIndex, activeClass, onClick }) => (
  <ul>
    {items.map((item, index) => (
      <li
        key={`${item}${index}`}
        className={`${activeIndex == index && activeClass}`}
        onClick={() => onClick(index)}
      >
        {item}
      </li>
    ))}
  </ul>
);
