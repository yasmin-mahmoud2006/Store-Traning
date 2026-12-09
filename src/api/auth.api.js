// import api from "./axios";

// // LOGIN

// export const login = async (payload) => {
//   const response = await api.post("/auth/login", payload);

//   if (response.data.token) {
//     localStorage.setItem("token", response.data.token);
//   }

//   return response.data;
// };

// // LOGOUT

// export const logout = async () => {
//   try {
//     const response = await api.post("/auth/logout");
//     return response.data;
//   } finally {
//     localStorage.removeItem("token");
//   }
// };

// // GET CURRENT USER

// export const getMe = async () => {
//   const response = await api.get("/auth/me");
//   return response.data;
// };

// // REGISTER - SEND OTP

// export const register = async (payload) => {
//   const response = await api.post("/auth/register/send-otp", payload);

//   return response.data;
// };

// // VERIFY REGISTRATION OTP

// export const verifyOTP = async (payload) => {
//   const response = await api.post("/auth/register/verify-otp", payload);
//   return response.data;
// };
// // FORGOT PASSWORD - SEND OTP

// export const forgotPassword = async (payload) => {
//   const response = await api.post("/auth/forgot-password/send-otp", payload);

//   return response.data;
// };

// // RESET PASSWORD - VERIFY OTP

// export const resetPassword = async (payload) => {
//   const response = await api.post("/auth/forgot-password/verify-otp", payload);

//   return response.data;
// };















import api from "./axios";





// LOGIN
export const login = async (payload) => {
  const response = await api.post("/auth/login", payload);

  if (response.data?.token) {
    localStorage.setItem("token", response.data.token);
  }

  return response;
};

// LOGOUT
export const logout = ()=>api.post('/auth/logout');

// GET CURRENT USER
export const getme = ()=>api.get('/auth/me');


 // REGISTER - SEND OTP

export const register = async (payload) => {
  const response = await api.post("/auth/register/send-otp", payload);
  return response.data;
};

// FORGOT PASSWORD - SEND OTP

export const forgotPassword = async (payload) => {
  const response = await api.post("/auth/forgot-password/send-otp", payload);

  return response.data;
};


// RESET PASSWORD - VERIFY OTP
export const resetPassword = async (payload) => {
  const response = await api.post("/auth/forgot-password/verify-otp", payload);

  return response.data;
};


