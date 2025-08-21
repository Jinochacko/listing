import { apiUrls } from "../utils/constants";
import { useFetchApi } from "../hooks/useFetchApi";
import { Listing } from "../templates/Listing";

/**
 *
 * Home page component
 * @returns Functional component
 */
export const Home = () => {
  const { data, isLoading, error } = useFetchApi(apiUrls.posts);

  return <Listing data={data} isLoading={isLoading} error={error} />;
};

export default Home;
