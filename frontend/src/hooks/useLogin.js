import React, { useState } from "react";
import { useAuthContext } from "../context/AuthContext";
import toast from "react-hot-toast";
import axios from "axios";

const useLogin = () => {
  const [loading, setLoading] = useState(false);
  const { setAuthUser } = useAuthContext();

  const login = async (username, password) => {
    const success = handleInputErrors(username, password);
    if (!success) return;
    setLoading(true);
    try {
      const res = await axios.post("/api/auth/login", {
        username,
        password,
      });

      if (res.data.error) {
        throw new Error(res.data.error);
      }
      localStorage.setItem("chat-user", JSON.stringify(res.data));
      setAuthUser(res.data);
    } catch (error) {
      // Handle error, using axios error handling
      if (error.response) {
        // Server responded with a status other than 200 range
        toast.error(error.response.data.error || "Login failed!");
      } else {
        // Something else happened
        toast.error(error.message || "Internal Server Error");
      }
    } finally {
      setLoading(false);
    }
  };
  return { loading, login };
};

export default useLogin;

function handleInputErrors(username, password) {
  if (!username || !password) {
    toast.error("Please fill in all fields");
    return false;
  }

  return true;
}
