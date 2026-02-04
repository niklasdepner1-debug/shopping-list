import { useState } from 'react';

interface ShoppingItem {
    _id: string;
    name: string;
    bought: boolean;
    createdAt: string;
}

interface Props {
    item: ShoppingItem;
    onToggle: (id: string, bought: boolean) => void;
    onDelete: (id: string) => void;
}

export function ShoppingItemComponent({ item, onToggle, onDelete }: Props) {
    const [isDeleting, setIsDeleting] = useState(false);

    const handleDelete = () => {
        setIsDeleting(true);
        setTimeout(() => {
            onDelete(item._id);
        }, 600);
    };

    return (
        <div className={`shopping-item ${item.bought ? 'shopping-item--bought' : ''} ${isDeleting ? 'shopping-item--deleting' : ''}`}>
            <input
                type="checkbox"
                className="shopping-item__checkbox"
                checked={item.bought}
                onChange={() => onToggle(item._id, !item.bought)}
                disabled={isDeleting}
            />
            <span className="shopping-item__name">{item.name}</span>
            <button
                className={`shopping-item__delete ${isDeleting ? 'shopping-item__delete--active' : ''}`}
                onClick={handleDelete}
                disabled={isDeleting}
            >
                <svg className="trash-icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path className="trash-lid" d="M3 6h18M8 6V4a2 2 0 012-2h4a2 2 0 012 2v2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    <path className="trash-can" d="M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0v11m4-11v11m4-11v11" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
            </button>
        </div>
    );
}
