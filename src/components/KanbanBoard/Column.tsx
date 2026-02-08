import { useDroppable } from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { Plus } from 'lucide-react';
import { Card } from './Card';
import { useMemo } from 'react';
import type { Column as ColumnType, Card as CardType } from '../../types/kanban';
import { useDispatch } from 'react-redux';
import { addCard } from '../../store/kanbanSlice';
import { v4 as uuidv4 } from 'uuid';
import React from 'react';

interface ColumnProps {
    column: ColumnType;
    cards: CardType[];
}

export const Column = ({ column, cards }: ColumnProps) => {
    const dispatch = useDispatch();

    const { setNodeRef } = useDroppable({
        id: column.id,
        data: {
            type: 'Column',
            column,
        },
    });

    const cardIds = useMemo(() => cards.map((card) => card.id), [cards]);

    const handleAddCard = (e: React.MouseEvent) => {
        e.stopPropagation();
        dispatch(addCard({
            id: uuidv4(),
            columnId: column.id,
            title: 'New Card'
        }));
    };

    return (
        <div ref={setNodeRef} className="kanban-column">
            <div className={`column-header ${column.id}`}>
                <div className="header-left">
                    <h2 className="column-title">{column.title}</h2>
                    <span className="card-count">{cards.length}</span>
                </div>
                <button
                    className="header-btn"
                    onClick={(e) => handleAddCard(e)}
                    onPointerDown={(e) => e.stopPropagation()}
                    title="Add Card"
                >
                    <Plus size={18} color="white" />
                </button>
            </div>

            <div className="column-content">
                <button
                    className="add-card-btn"
                    onClick={(e) => handleAddCard(e)}
                    onPointerDown={(e) => e.stopPropagation()}
                >
                    <Plus size={16} />
                    Add Card
                </button>

                <div className="card-list">
                    <SortableContext items={cardIds} strategy={verticalListSortingStrategy}>
                        {cards.map((card) => (
                            <Card key={card.id} card={card} />
                        ))}
                    </SortableContext>
                </div>
            </div>
        </div>
    );
};
