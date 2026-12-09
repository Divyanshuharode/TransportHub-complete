import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'

const transporterStore = create(persist((set) => ({
    transporter: null,
    isAuthenticated: false,

    loginInfo: (data) => set(() => ({
        transporter: data,
        isAuthenticated: true
    })),

    logOut: () => {
        set(() => ({
            transporter: null,
            isAuthenticated: false
        }));

        transporterStore.persist.clearStorage();
    }
}), {
    name: "transporter data",
    storage: createJSONStorage(() => sessionStorage)
}))

export default transporterStore;