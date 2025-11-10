import axios from "axios";
import AuthService from "./AuthService";

const API_URL = "http://localhost:3000/api";

class EventService {
  getEvents() {
    const user = AuthService.getCurrentUser();
    return axios.get(`${API_URL}/events`, {
      headers: {
        Authorization: `Bearer ${user.accessToken}`,
      },
    });
  }
}

export default new EventService();
