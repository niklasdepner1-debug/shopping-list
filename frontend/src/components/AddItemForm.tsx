import { useState, FormEvent } from 'react';

interface Props {
    onAdd: (name: string) => Promise<void>;
}

export function AddItemForm({ onAdd }: Props) {
    const [name, setName] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        if (!name.trim() || isLoading) return;

        setIsLoading(true);
        try {
            await onAdd(name.trim());
            setName('');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <form className="add-form" onSubmit={handleSubmit}>
            <input
                type="text"
                className="add-form__input"
                placeholder="Hi Calvin, was darfs sein?"
                value={name}
                onChange={(e) => setName(e.target.value)}
                disabled={isLoading}
            />
            <button
                type="submit"
                className="add-form__button"
                disabled={!name.trim() || isLoading}
            >
                {isLoading ? '...' : 'Hinzufügen'}
            </button>
        </form>
    );
}
