import { create } from "zustand";
import { API } from "../config/api";
import toast from "react-hot-toast";
export const useBrokerStore = create((set) => ({
  isCheckingAuth: true,
  authUser: null,
  isLogging: false,
  isRegistering: false,
  isLoggingOut: false,
  isVerifying: false,

  checkAuth: async () => {
    try {
      const response = await API.get("/users/get-user");
      set({ authUser: response.data?.user });
    } catch (error) {
      console.log(error);
      set({ authUser: null });
      throw error;
    } finally {
      set({ isCheckingAuth: false });
    }
  },

  register: async (data) => {
    set({ isRegistering: true });
    try {
      const response = await API.post("/users/register", data);
      set({ authUser: response.data?.user });
      toast.success("Email sent, please verify your email");
    } catch (error) {
      console.log(error);
      set({ authUser: null });
      throw error;
    } finally {
      set({ isRegistering: false });
    }
  },

  login: async (data) => {
    set({ isLogging: true });
    try {
      const response = await API.post("/users/login", data);
      set({ authUser: response.data.user });
      toast.success("Logged in");
    } catch (error) {
      console.log(error);
      set({ authUser: null });
      throw error;
    } finally {
      set({ isLogging: false });
    }
  },

  logout: async () => {
    set({ isLoggingOut: true });
    try {
      const response = await API.post("/users/logout");
      set({ authUser: null });
      toast.success(response.data.message);
    } catch (error) {
      console.log(error);
      throw error;
    } finally {
      set({ isLoggingOut: false });
    }
  },

  verifyId: async (token) => {
    set({ isVerifying: true });
    try {
      const response = await API.patch("/users/verify-account", { token });
      set({ authUser: response.data.user });
      return response.data?.visited;
      // return response.data.user?.isverified;
    } catch (error) {
      console.log(error);
      set({ authUser: null });
      throw error;
    } finally {
      set({ isVerifying: false, authUser: null });
    }
  },
}));
