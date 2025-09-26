import Api from "../Api/Api";
import { useInfiniteQuery } from "@tanstack/react-query";

let limit = 12;
 export const fetchpokemon = async ({ pageParam = 0 }) => {
   const { data } = await Api.get("/pokemon", {
     params: { offset: pageParam, limit },
   });
   return { ...data, offset: pageParam };
 };

export const usePokemons =  () => {
  return  useInfiniteQuery({
    queryKey: ["pokemon", limit],
    queryFn: fetchpokemon,
    initialPageParam: 0,
        getNextPageParam: (lastPage) => {
      if (!lastPage?.next) return undefined;
      // next is a full URL from pokekee mon api ka ; read its offset
      try {
        const url = new URL(lastPage.next);
        const off = url.searchParams.get("offset");
        return off ? Number(off) : undefined;
      } catch {
        // fallback if URL parsing fails
        const m = String(lastPage.next).match(/offset=(\d+)/);//["offset=36", "36"]
        return m ? Number(m[1]) : undefined;
      }
    },
    
  });

}
 
  



export const flattenPokemons = (queryData) => {
  return queryData ? queryData.pages.flatMap((p) => p.results) : [];
};





export const highartworkurl = (name) =>`https://img.pokemondb.net/artwork/${name}.jpg`;