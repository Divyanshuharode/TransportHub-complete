
"use client";
import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

export const useCustomerStore = create(persist((set) => ({
  customer: null,
  isAuthenticated: false,
  setCustomer: customer => set({ customer, isAuthenticated: true }),
  setProfileImage: profile_image => set(state => ({
    customer: { ...state.customer, profile_image }
  })),
  logout: () => set({ customer: null, isAuthenticated: false })
}), { name: "transporthub-customer", storage: createJSONStorage(() => localStorage) }));
