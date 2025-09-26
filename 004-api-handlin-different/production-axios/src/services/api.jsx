
import axios from "axios";
import { ENDPOINTS } from './endpoint';

const api = axios.create({
  baseURL: "https://hacker-news.firebaseio.com",
  timeout: 10000,
});

export const getopstores = async () => {
  const res = await api.get(ENDPOINTS.TOP_STORIES);
  return res.data;
};

export const getStoryById = async (id) => {
  const res = await api.get(ENDPOINTS.STORY_BY_ID(id));
  return res.data;
};

   export const getNewStories= async (id) => {
    const response = await apiClient.get(ENDPOINTS.NEW_STORIES);
    return response.data;}


    export const getMultipleStories= async (ids, limit = 10) =>{
      const storyPromises = ids
      .slice(0, limit)
      .map(id => getStoryById(id));
    
    const stories = await Promise.all(storyPromises);
    
    return stories.filter(story => 
      story && story.type === 'story' && story.title
    );
  }


  export const getTopStoriesWithDetails = async (limit = 10) => {
  const topStoryIds = await getopstores();
  return   getMultipleStories(topStoryIds, limit);
}