import {
    DndContext,
    DragOverlay,
    PointerSensor,
    useSensor,
    useSensors,
    defaultDropAnimationSideEffects,
} from '@dnd-kit/core';
import type { DragEndEvent, DragOverEvent } from '@dnd-kit/core';
import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import type { RootState } from '../../store';
import { moveCard } from '../../store/kanbanSlice';
import { Column } from './Column';
import { Card } from './Card';
import type { Card as CardType } from '../../types/kanban';
import './KanbanBoard.css';

export const KanbanBoard = () => {
    const { columns, cards } = useSelector((state: RootState) => state.kanban);
    const dispatch = useDispatch();

    const [activeCard, setActiveCard] = useState<CardType | null>(null);

    const sensors = useSensors(
        useSensor(PointerSensor, {
            activationConstraint: {
                distance: 5,
            },
        })
    );

    const handleDragStart = (event: any) => {
        if (event.active.data.current?.type === 'Card') {
            setActiveCard(event.active.data.current.card);
        }
    };

    const handleDragOver = (event: DragOverEvent) => {
        const { active, over } = event;
        if (!over) return;

        const activeId = active.id;
        const overId = over.id;

        if (activeId === overId) return;

        const isActiveACard = active.data.current?.type === 'Card';
        const isOverACard = over.data.current?.type === 'Card';

        if (!isActiveACard) return;

        // Dropping a Card over another Card
        if (isOverACard) {
            dispatch(moveCard({ cardId: activeId as string, overId: overId as string }));
        }

        // Dropping a Card over a Column
        const isOverAColumn = over.data.current?.type === 'Column';
        if (isOverAColumn) {
            dispatch(moveCard({ cardId: activeId as string, overId: overId as string }));
        }
    };

    const handleDragEnd = (_event: DragEndEvent) => {
        setActiveCard(null);
    };

    return (
        <div className="kanban-container">
            <header className="board-header">
                <h1 className="board-title">Kanban Board</h1>
            </header>
            <DndContext
                sensors={sensors}
                onDragStart={handleDragStart}
                onDragOver={handleDragOver}
                onDragEnd={handleDragEnd}
            >
                <div className="kanban-board">
                    {columns.map((col) => (
                        <Column
                            key={col.id}
                            column={col}
                            cards={cards.filter((c) => c.columnId === col.id)}
                        />
                    ))}
                </div>

                <DragOverlay dropAnimation={{
                    sideEffects: defaultDropAnimationSideEffects({
                        styles: {
                            active: {
                                opacity: '0.5',
                            },
                        },
                    }),
                }}>
                    {activeCard ? <Card card={activeCard} isOverlay /> : null}
                </DragOverlay>
            </DndContext>
        </div>
    );
};
