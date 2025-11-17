import axios from "axios";
import { config } from "../config.ts";

export const httpRequester = axios.create({
  baseURL: `http://localhost:${config.port}/api`,
  validateStatus: () => true // Faire en sorte que l'instance AXIOS ne lève pas d'erreur quand on a une 4XX ou une 5XX mais simplement la renvoie
});
