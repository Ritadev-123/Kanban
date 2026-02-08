import { configureStore } from '@reduxjs/toolkit';
import kanbanReducer from './kanbanSlice';

const PERSISTENCE_KEY = 'kanban-state';

const loadState = () => {
    try {
        const serializedState = localStorage.getItem(PERSISTENCE_KEY);
        if (serializedState === null) {
            return undefined;
        }
        return { kanban: JSON.parse(serializedState) };
    } catch (err) {
        return undefined;
    }
};

const saveState = (state: any) => {
    try {
        const serializedState = JSON.stringify(state.kanban);
        localStorage.setItem(PERSISTENCE_KEY, serializedState);
    } catch {
        // Ignore write errors
    }
};

export const store = configureStore({
    reducer: {
        kanban: kanbanReducer,
    },
    preloadedState: loadState(),
});

store.subscribe(() => {
    saveState(store.getState());
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
