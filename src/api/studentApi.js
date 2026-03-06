import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000"
});

export const getStudents = (page, limit, search="") =>
  API.get(`/students?page=${page}&limit=${limit}&search=${search}`);

export const getStudent = (id) =>
  API.get(`/students/${id}`);

export const createStudent = (data) =>
  API.post(`/students`, data);

export const updateStudent = (id, data) =>
  API.put(`/students/${id}`, data);

export const deleteStudent = (id) =>
  API.delete(`/students/${id}`);