import axios from "axios";

const API_URL = "http://157.90.22.72/api"; 
export async function getProjects() {
  const res = await axios.get(`${API_URL}/projects`);
  return res.data;
}

export async function createProject(data: any) {
  const res = await axios.post(`${API_URL}/projects`, data);
  return res.data;
}
