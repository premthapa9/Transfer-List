import { useEffect, useState } from "react";

const useFetch = (url) => {
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  async function getData(url) {
    setLoading(true);
    try {
      const res = await fetch(url);
      if (!res.ok) {
        setError(res.status);
      }
      const json = await res.json();
      setLoading(false);
      setData(json);
    } catch (err) {
      setError(err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    getData(url);
  }, [url]);

  return {
    data,
    error,
    loading,
  };
};

export default useFetch;
