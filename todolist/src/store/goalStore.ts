import { create } from "zustand";
import { devtools } from "zustand/middleware";

export type goal = {
        id: number;
        name: string;
        description: string;
        dueDate: string;

}

type goalStore = {
        goals: goal[];
        setGoals: (goals: goal[]) => void;
        removeGoal: (goal: goal) => void;
        addGoal: (goal: goal) => void;
};

export const useGoalStore = create<goalStore>()(devtools(
    (set) => ({
        goals: [],
        setGoals: (goals) => set({ goals }),
        removeGoal: (goal) => set((state) => ({goals: state.goals.filter((g) => g.id !== goal.id)})),
        addGoal: (goal) => set((state) => ({goals: [...state.goals, goal]})),
    }),
    { name: 'goal-store' }
));