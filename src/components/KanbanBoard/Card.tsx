import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { Trash2 } from 'lucide-react';
import type { Card as CardType } from '../../types/kanban';
import { useDispatch } from 'react-redux';
import { deleteCard, updateCardTitle } from '../../store/kanbanSlice';

interface CardProps {
    card: CardType;
    isOverlay?: boolean;
}

export const Card = ({ card, isOverlay }: CardProps) => {
    const dispatch = useDispatch();
    const {
        attributes,
        listeners,
        setNodeRef,
        transform,
        transition,
        isDragging,
    } = useSortable({
        id: card.id,
        data: {
            type: 'Card',
            card,
        },
    });

    const style = {
        transition,
        transform: CSS.Translate.toString(transform),
    };

    const handleDelete = (e: React.MouseEvent) => {
        e.stopPropagation();
        dispatch(deleteCard(card.id));
    };

    const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        dispatch(updateCardTitle({ id: card.id, title: e.target.value }));
    };

    return (
        <div
            ref={setNodeRef}
            style={style}
            className={`kanban-card ${isDragging ? 'dragging' : ''} ${isOverlay ? 'overlay' : ''}`}
            {...attributes}
            {...listeners}
        >
            <div className={`card-accent ${card.columnId}`} />
            <div className="card-content">
                <div className="card-top">
                    <input
                        className="card-title-input"
                        value={card.title}
                        onChange={handleTitleChange}
                        onPointerDown={(e) => e.stopPropagation()}
                        onMouseDown={(e) => e.stopPropagation()}
                    />
                    <button className="btn-icon" onClick={handleDelete} title="Delete Card">
                        <Trash2 size={18} />
                    </button>
                </div>
                <div className="card-pill" />
            </div>
        </div>
    );
};
