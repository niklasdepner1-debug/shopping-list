import { Request, Response } from 'express';
import { ShoppingItem, IShoppingItem } from '../models/ShoppingItem';

export const getAllItems = async (_req: Request, res: Response): Promise<void> => {
    try {
        const items: IShoppingItem[] = await ShoppingItem.find().sort({ createdAt: -1 });
        res.status(200).json(items);
    } catch (error) {
        console.error('Fehler beim Laden der Einträge:', error);
        res.status(500).json({ message: 'Einträge konnten nicht geladen werden' });
    }
};

export const createItem = async (req: Request, res: Response): Promise<void> => {
    try {
        const { name } = req.body;

        if (!name || typeof name !== 'string' || name.trim() === '') {
            res.status(400).json({ message: 'Bitte einen gültigen Produktnamen angeben' });
            return;
        }

        const newItem: IShoppingItem = new ShoppingItem({
            name: name.trim(),
            bought: false
        });

        const savedItem = await newItem.save();
        res.status(201).json(savedItem);
    } catch (error) {
        console.error('Fehler beim Erstellen des Eintrags:', error);
        res.status(500).json({ message: 'Eintrag konnte nicht erstellt werden' });
    }
};

export const updateItemStatus = async (req: Request, res: Response): Promise<void> => {
    try {
        const { id } = req.params;
        const { bought } = req.body;

        if (typeof bought !== 'boolean') {
            res.status(400).json({ message: 'Status muss true oder false sein' });
            return;
        }

        const updatedItem = await ShoppingItem.findByIdAndUpdate(
            id,
            { bought },
            { new: true, runValidators: true }
        );

        if (!updatedItem) {
            res.status(404).json({ message: 'Eintrag wurde nicht gefunden' });
            return;
        }

        res.status(200).json(updatedItem);
    } catch (error) {
        console.error('Fehler beim Aktualisieren des Eintrags:', error);
        res.status(500).json({ message: 'Eintrag konnte nicht aktualisiert werden' });
    }
};

export const deleteItem = async (req: Request, res: Response): Promise<void> => {
    try {
        const { id } = req.params;

        const deletedItem = await ShoppingItem.findByIdAndDelete(id);

        if (!deletedItem) {
            res.status(404).json({ message: 'Eintrag wurde nicht gefunden' });
            return;
        }

        res.status(200).json({ message: 'Eintrag erfolgreich gelöscht', item: deletedItem });
    } catch (error) {
        console.error('Fehler beim Löschen des Eintrags:', error);
        res.status(500).json({ message: 'Eintrag konnte nicht gelöscht werden' });
    }
};
