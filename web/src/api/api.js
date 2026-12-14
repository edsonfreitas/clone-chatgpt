import axios from "axios";
const baseURL = "http://localhost:5555/api/prompt";

export const makeRequest = async (message) => {
  const { data} = await axios.post(baseURL, message)
  return data;
}
