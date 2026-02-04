interface ShoppingItem {
    _id: string;
    name: string;
    bought: boolean;
    createdAt: string;
}

const API_URL = 'http://localhost:5000/items';

export const getItems = async () => {
    const response = await fetch(API_URL);
    if (!response.ok) throw new Error('Fehler beim Laden');
    return response.json();
};

export const createItem = async (name: string) => {
    const response = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name })
    });
    if (!response.ok) throw new Error('Fehler beim Erstellen');
    return response.json();
};

export const updateItem = async (id: string, bought: boolean) => {
    const response = await fetch(`${API_URL}/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ bought })
    });
    if (!response.ok) throw new Error('Fehler beim Aktualisieren');
    return response.json();
};

export const deleteItem = async (id: string) => {
    const response = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE'
    });
    if (!response.ok) throw new Error('Fehler beim Loeschen');
};
