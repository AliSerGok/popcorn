import { useEffect, useState } from "react";
const KEY = "82b2677a";

export function useMovie(query) {
  const [movies, setMovies] = useState([]);
  const [isLoding, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  useEffect(
    function () {
      //callBack?.();
      const controller = new AbortController();
      async function fetchMovies() {
        try {
          setIsLoading(true);
          setError("");
          const res = await fetch(
            `http://www.omdbapi.com/?apikey=${KEY}&s=${query}
              `,
            { signal: controller.signal }
          );
          if (!res.ok)
            throw new Error("Something went wrong with fetching data !!!");
          const data = await res.json();
          if (data.Response === "False") throw new Error("Movie Not Found!!");
          setMovies(data.Search);
          setIsLoading(false);
          setError("");
        } catch (err) {
          if (err.name !== "AbortError") {
            console.error(err.message);
            setError(err.message);
          }
        } finally {
          setIsLoading(false);
        }
      }
      if (query.length < 3) {
        setMovies([]);
        setError("");
        return;
      }
      //handleOnCloseMovie();
      fetchMovies();
      return function () {
        controller.abort();
      };
    },
    [query]
  );

  return { movies, isLoding, error };
}
