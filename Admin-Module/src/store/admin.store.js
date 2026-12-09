import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

const adminStore = create(persist((set) => ({
    isAuthenticated: false,
    admin: null,

    loginInfo: (data) => set({
        isAuthenticated: true,
        admin: data
    }),

    logoutInfo: () => {
        set({
            isAuthenticated: false,
            admin: null
        });
        adminStore.persist.clearStorage();
    }
}), {
    name: "admin data",
    storage: createJSONStorage(() => sessionStorage) // for session starage 
}));

export default adminStore;