import { create } from "zustand";
import { devtools } from "zustand/middleware";

type menu = {
    active: string;
};

type MenuState = {
    menu: menu;
    setActive: (active: string) => void;
};

export const menuStore = create<MenuState>()(devtools(
    (set) => ({
        menu: { active: 'tasks' },
        setActive: (active) => set(() => ({ menu: { active } })),
    }),
    { name: 'menu-store' }
));