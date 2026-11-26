/* eslint-disable no-unused-vars -- delete this line when you start writing the code */
// Step 2: a custom hook that gets JSON from any url.
// It knows nothing about news - you can use it again in every project.
import { useState } from "react"
import { useEffect } from "react"
import { NEWS_URL } from "../config"
/**
 * @param {string} url - the address to fetch
 * @returns {{ data: any, loading: boolean }}
 *   data    - the JSON that the url returned (null until it arrives)
 *   loading - true while waiting for the answer
 */
export default function useFetch(url) {
  // TODO: useState for data and for loading
  // TODO: useEffect with an empty dependency array [] that runs once:
  //   1. check localStorage first - if the answer of this url is saved there, use it (no fetch!)
  //   2. otherwise fetch(url) -> response.json() -> save it in data AND in localStorage
  //   3. at the end, loading = false
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  useEffect(() => {
    async function getData() {
      try {
        const savedNews = localStorage.getItem(url);

        if (savedNews) {
          setData(JSON.parse(savedNews));
        } else {
          const response = await fetch(url);

          if (!response.ok) {
            throw new Error("Failed to fetch data");
          }

          const result = await response.json();

          setData(result);
          localStorage.setItem(url, JSON.stringify(result));
        }
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    }

    getData();
  }, []);
  
  
  return { data, loading }
}
