import React, { useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { useAuthContext } from "../context/AuthContext";

const useSignup = () => {
  const [loading, setLoading] = useState(false);
  const { setAuthUser } = useAuthContext();

  const signup = async ({
    fullName,
    username,
    password,
    confirmPassword,
    gender,
  }) => {
    // Validate inputs before proceeding
    const success = handleInputErrors({
      fullName,
      username,
      password,
      confirmPassword,
      gender,
    });
    if (!success) return;

    setLoading(true);
    try {
      // Making the POST request using axios
      const res = await axios.post("/api/auth/signup", {
        fullName,
        username,
        password,
        confirmPassword,
        gender,
      });

      // Handle the response data
      console.log(res.data);
      toast.success("Signup successful!");

      //loaclstorage
      localStorage.setItem("chat-user", JSON.stringify(res.data));
      setAuthUser(res.data);
    } catch (error) {
      // Handle error, using axios error handling
      if (error.response) {
        // Server responded with a status other than 200 range
        toast.error(error.response.data.error || "Signup failed!");
      } else {
        // Something else happened
        toast.error(error.message || "Internal Server Error");
      }
    } finally {
      setLoading(false);
    }
  };

  return { loading, signup };
};

export default useSignup;

function handleInputErrors({
  fullName,
  username,
  password,
  confirmPassword,
  gender,
}) {
  if (!fullName || !username || !password || !confirmPassword || !gender) {
    toast.error("Please fill in all fields");
    return false;
  }
  if (password !== confirmPassword) {
    toast.error("Passwords do not match");
    return false;
  }
  if (password.length < 6) {
    toast.error("Password must be at least 6 characters");
    return false;
  }
  return true;
}

// import axios from "axios";
// import React, { useState } from "react";
// import toast from "react-hot-toast";

// const useSignup = () => {
//   const [loading, setLoading] = useState(false);

//   const signup = async ({
//     fullName,
//     username,
//     password,
//     confirmPassword,
//     gender,
//   }) => {
//     const success = handleInputErrors({
//       fullName,
//       username,
//       password,
//       confirmPassword,
//       gender,
//     });
//     if (!success) return;

//     setLoading(true);
//     try {
//       const res = await axios.post("/api/auth/signup", {
//         // headers: { "Content-Type": "application/json" },
//         // body: JSON.stringify({
//           fullName,
//           username,
//           password,
//           confirmPassword,
//           gender,
//         // }),
//       });

//       const data = await res.json();
//       console.log(data);
//     } catch (error) {
//       toast.error(error.message);
//     } finally {
//       setLoading(false);
//     }
//   };
//   return { loading, signup };
// };

// export default useSignup;

// function handleInputErrors({
//   fullName,
//   username,
//   password,
//   confirmPassword,
//   gender,
// }) {
//   if (!fullName || !username || !password || !confirmPassword || !gender) {
//     toast.error("Please fill in all fields");
//     return false;
//   }
//   if (password !== confirmPassword) {
//     toast.error("Password do not match");
//     return false;
//   }
//   if (password.length < 6) {
//     toast.error("Password must be at least 6 characters");
//     return false;
//   }
//   return true;
// }
