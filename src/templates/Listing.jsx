import { useState } from "react";
import { classNames, thumbnails } from "../utils/constants";
import Header from "../components/organisms/Header";
import Card from "../components/organisms/Card";
import { Loader } from "../components/atoms/Loader";
import { Error } from "../components/molecules/Error";

/**
 *
 * Component which renders header and blog posts
 * @param {Object} props Component props
 * @returns Functional component
 */
export const Listing = ({ data, isLoading, error }) => {
  const [listType, setListType] = useState(0);

  return (
    <>
      <Header setListType={setListType} listType={listType} data={data} />
      {isLoading && <Loader />}
      {data && (
        <main
          className={`${listType == 0 && classNames.card} ${
            listType == 1 && classNames.list
          }`}
        >
          {data.map(({ id, title, body }, i) => (
            <Card
              key={`${id}${title}`}
              title={title}
              content={body}
              thumbnail={thumbnails[i % 10]}
            />
          ))}
        </main>
      )}
      {error && <Error status={error} />}
    </>
  );
};

export default Listing;
