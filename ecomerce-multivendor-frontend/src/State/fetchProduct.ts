import axios from "axios";

const api = "http://localhost:5454/products";
export const fetchProducs = async () => {
  try {
    const response = await axios.get(api);
    console.log("response ", response);
  } catch (error) {
    console.log(error);
  }
};
