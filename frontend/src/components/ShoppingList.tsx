import { ShoppingItemComponent } from './ShoppingItemComponent';

interface ShoppingItem {
    _id: string;
    name: string;
    bought: boolean;
    createdAt: string;
}

interface Props {
    items: ShoppingItem[];
    onToggle: (id: string, bought: boolean) => void;
    onDelete: (id: string) => void;
}

export function ShoppingList({ items, onToggle, onDelete }: Props) {
    if (items.length === 0) {
        return (
            <div className="shopping-list">
                <p className="empty-state">Deine Einkaufsliste ist leer</p>
            </div>
        );
    }

    return (
        <div className="shopping-list">
            {items.map(item => (
                <ShoppingItemComponent
                    key={item._id}
                    item={item}
                    onToggle={onToggle}
                    onDelete={onDelete}
                />
            ))}
        </div>
    );
}
