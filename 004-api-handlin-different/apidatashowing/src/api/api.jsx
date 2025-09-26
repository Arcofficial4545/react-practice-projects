
import axios from 'axios'

const api = axios.create({
baseURL:"https://hacker-news.firebaseio.com"
})
export const FerchArticles = async () => {
  let res = await axios.get("/v0/topstories.json")  ;
if (!res.ok) throw new Error('Failed to fetch top stories');
  return res.json(); 
};



export const fetchstorybyid = async (id) => {
  let res = await fetch("ttps://hacker-news.firebaseio.com/v0/item/${id}.json");
  if (!res.ok) throw new Error('Failed to fetch top stories');
  return res.json(); 
};
