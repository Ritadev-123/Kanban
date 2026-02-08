import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { KanbanState, Card, ColumnId } from '../types/kanban';
import { v4 as uuidv4 } from 'uuid';

const initialState: KanbanState = {
    columns: [
        { id: 'todo', title: 'Todo' },
        { id: 'in-progress', title: 'In Progress' },
        { id: 'done', title: 'Done' },
    ],
    cards: [
        // Todo
        { id: uuidv4(), columnId: 'todo', title: 'Create initial project plan' },
        { id: uuidv4(), columnId: 'todo', title: 'Design landing page' },
        { id: uuidv4(), columnId: 'todo', title: 'Review codebase structure' },
        // In Progress
        { id: uuidv4(), columnId: 'in-progress', title: 'Implement authentication' },
        { id: uuidv4(), columnId: 'in-progress', title: 'Set up database schema' },
        { id: uuidv4(), columnId: 'in-progress', title: 'Fix navbar bugs' },
        // Done
        { id: uuidv4(), columnId: 'done', title: 'Organize project repository' },
        { id: uuidv4(), columnId: 'done', title: 'Write API documentation' },
    ],
};

const kanbanSlice = createSlice({
    name: 'kanban',
    initialState,
    reducers: {
        addCard: (state, action: PayloadAction<{ id: string; columnId: ColumnId; title: string }>) => {
            const newCard: Card = {
                id: action.payload.id,
                columnId: action.payload.columnId,
                title: action.payload.title,
            };
            state.cards.push(newCard);
        },
        deleteCard: (state, action: PayloadAction<string>) => {
            state.cards = state.cards.filter((card) => card.id !== action.payload);
        },
        updateCardTitle: (state, action: PayloadAction<{ id: string; title: string }>) => {
            const card = state.cards.find((c) => c.id === action.payload.id);
            if (card) {
                card.title = action.payload.title;
            }
        },
        moveCard: (state, action: PayloadAction<{ cardId: string; overId: string }>) => {
            const { cardId, overId } = action.payload;
            const activeCardIndex = state.cards.findIndex((c) => c.id === cardId);

            if (activeCardIndex === -1) return;

            const activeCard = state.cards[activeCardIndex];

            // Check if overId is a column
            const isColumn = state.columns.some(col => col.id === overId);

            if (isColumn) {
                // Moving to an empty column or bottom of a column
                activeCard.columnId = overId as ColumnId;
            } else {
                // Moving over another card
                const overCardIndex = state.cards.findIndex((c) => c.id === overId);
                if (overCardIndex !== -1) {
                    const overCard = state.cards[overCardIndex];
                    activeCard.columnId = overCard.columnId;

                    // Reorder within column
                    state.cards.splice(activeCardIndex, 1);
                    const newIndex = state.cards.findIndex((c) => c.id === overId);
                    state.cards.splice(newIndex, 0, activeCard);
                }
            }
        },
    },
});

export const { addCard, deleteCard, updateCardTitle, moveCard } = kanbanSlice.actions;
export default kanbanSlice.reducer;
