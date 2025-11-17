import axios from "axios";
import { config } from "../config.ts";

export const httpRequester = axios.create({
  baseURL: `http://localhost:${config.port}/api`
});
