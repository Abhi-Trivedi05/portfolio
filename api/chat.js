import process from "node:process";
import { chat } from "../netlify/functions/chat.js";

export default {
  fetch(request) {
    const ip = request.headers.get("x-forwarded-for")?.split(",")[0].trim();
    return chat(request, process.env, ip || "unknown");
  },
};
