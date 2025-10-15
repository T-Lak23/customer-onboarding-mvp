import { create } from "zustand";
import { API } from "../config/api";
import toast from "react-hot-toast";

export const useCustomerStore = create((set, get) => ({
  isCreatingCustomer: false,
  customers: [],
  isLoadingCustomer: false,
  selectedCustomer: null,
  isLoadingOneCustomer: false,
  page: 1,
  limit: 10,
  totalPage: 0,
  totalCount: 0,

  createCustomer: async (data) => {
    set({ isCreatingCustomer: true });
    try {
      const response = await API.post("/customers/create-customer", data);
      set({
        customers: [...get().customers, response.data.customer],
        selectedCustomer: response.data.customer,
      });
      toast.success("New customer added");
    } catch (error) {
      set({ selectedCustomer: null });
      throw error;
    } finally {
      set({ isCreatingCustomer: false });
    }
  },

  setPage: (newPage) => set({ page: newPage }),

  getAllCustomers: async () => {
    set({ isLoadingCustomer: true });
    try {
      const response = await API.get("/customers/fetch-all-customers", {
        params: {
          page: get().page,
          limit: get().limit,
        },
      });
      set({
        customers: response.data.customers,
        page: response.data.page,
        limit: response.data.limit,
        totalPage: response.data.totalPages,
        totalCount: response.data.totalCount,
      });
    } catch (error) {
      throw error;
    } finally {
      set({ isLoadingCustomer: false });
    }
  },

  getOneCustomer: async (id) => {
    set({ isLoadingOneCustomer: true });
    try {
      const response = await API.get(`/customers/fetch-one/${id}`);
      set({ selectedCustomer: response.data.customer });
    } catch (error) {
      throw error;
    } finally {
      set({ isLoadingOneCustomer: false });
    }
  },
}));
