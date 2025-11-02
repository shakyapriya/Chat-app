import React, { useState } from "react";
import { useAuthContext } from "../context/AuthContext";
import toast from "react-hot-toast";
import axios from "axios";

const useLogout = () => {
  const [loading, setLoading] = useState(false);
  const { setAuthUser } = useAuthContext();

  const logout = async () => {
    setLoading(true);
    try {
      // No need to call .json(), axios parses response to JSON automatically
      const res = await axios.post("/api/auth/logout");

      if (res.data.error) {
        throw new Error(res.data.error);
      }

      // Removing user from local storage and updating auth state
      localStorage.removeItem("chat-user");
      setAuthUser(null);

      toast.success("Logged out successfully!");
    } catch (error) {
      toast.error(error.message || "Failed to log out.");
    } finally {
      setLoading(false);
    }
  };

  return { loading, logout };
};

export default useLogout;
