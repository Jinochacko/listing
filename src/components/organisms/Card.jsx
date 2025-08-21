import { Image } from "../atoms/Image";
import { TitleAndDescription } from "../molecules/TitleAndDescription";

/**
 *
 * Card component for listing blog posts
 * @param {Object} props Component props
 * @returns Functional component
 */
export const Card = ({ title, content, thumbnail }) => (
  <article role="carditem">
    <div className="card-image-wrapper">
      <Image src={thumbnail} alt={title} />
    </div>
    <TitleAndDescription
      title={title}
      description={content}
      wrapperClass="card-content-wrapper"
    />
  </article>
);

export default Card;
