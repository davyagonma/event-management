import axios from "axios";

const API_URL = "http://localhost:3000/api";

class AuthService {
  login(email, password) {
    return axios.post(`${API_URL}/auth/login`, {
      email,
      password,
    });
  }

  logout() {
    localStorage.removeItem("user");
  }

  getCurrentUser() {
    return JSON.parse(localStorage.getItem("user"));
  }
}

export default new AuthService();
