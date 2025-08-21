import { useState, useEffect } from "react";

/**
 *
 * Custom hook for fetching API data
 * @param {String} url Server API url
 * @param {Object} options Server API call options such as request body, headers, method etc. Defaulted to empty object
 * @returns {Object} Object containing response data, isLoading and error
 */
export const useFetchApi = (url, options = {}) => {
  const [data, setData] = useState(null);
  const [isLoading, setIsloading] = useState(false);
  const [error, setError] = useState(null);

  const fetchData = async () => {
    setIsloading(true);

    try {
      const response = await fetch(url, options);

      if (!response.ok) {
        throw new Error(response.status);
      }

      const result = await response.json();
      setData(result);
    } catch (error) {
      setError(error.message);
    }

    setIsloading(false);
  };

  useEffect(() => {
    fetchData();
  }, []);

  return { data, isLoading, error };
};
