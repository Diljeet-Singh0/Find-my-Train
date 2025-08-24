import axios from "axios";

const API_BASE = "http://localhost:5000/api"; // your backend URL

export const fetchAllTrains = () => axios.get(`${API_BASE}/trains`);
export const fetchTrainByNumber = (train_number) =>
  axios.get(`${API_BASE}/trains/${train_number}`);
export const fetchTrainStatus = (train_number) =>
  axios.get(`${API_BASE}/trains/${train_number}/status`);
export const searchTrains = (from, to) =>
  axios.get(`${API_BASE}/trains/search?from=${from}&to=${to}`);

export const fetchAllStations = () => axios.get(`${API_BASE}/stations`);
export const searchStations = (q) =>
  axios.get(`${API_BASE}/stations/search?q=${q}`);
