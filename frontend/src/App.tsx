import { useState, useEffect } from 'react';
import { getItems, createItem, updateItem, deleteItem } from './services/apiService';
import { AddItemForm } from './components/AddItemForm';
import { ShoppingList } from './components/ShoppingList';
import './styles/main.scss';

interface ShoppingItem {
    _id: string;
    name: string;
    bought: boolean;
    createdAt: string;
}

function App() {
    const [items, setItems] = useState<ShoppingItem[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        loadItems();
    }, []);

    const loadItems = async () => {
        try {
            setError(null);
            const data = await getItems();
            setItems(data);
        } catch (err) {
            setError('Fehler beim Laden der Einkaufsliste');
        } finally {
            setIsLoading(false);
        }
    };

    const handleAdd = async (name: string) => {
        const newItem = await createItem(name);
        setItems([newItem, ...items]);
    };

    const handleToggle = async (id: string, bought: boolean) => {
        const updatedItem = await updateItem(id, bought);
        setItems(items.map(item =>
            item._id === id ? updatedItem : item
        ));
    };

    const handleDelete = async (id: string) => {
        await deleteItem(id);
        setItems(items.filter(item => item._id !== id));
    };

    if (isLoading) {
        return <div className="loading">Lädt...</div>;
    }

    return (
        <div className="app">
            <header className="header">
                <h1>🛒 Einkaufsliste</h1>
            </header>

            {error && <div className="error">{error}</div>}

            <AddItemForm onAdd={handleAdd} />

            <ShoppingList
                items={items}
                onToggle={handleToggle}
                onDelete={handleDelete}
            />
        </div>
    );
}

export default App;
