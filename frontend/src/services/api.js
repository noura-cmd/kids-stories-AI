import axios from "axios";

const API = axios.create({
  baseURL: "https://magictalesai.onrender.com/api/stories",
});

export default API;
