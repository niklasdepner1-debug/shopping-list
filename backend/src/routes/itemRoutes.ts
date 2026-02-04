import { Router } from 'express';
import {
    getAllItems,
    createItem,
    updateItemStatus,
    deleteItem
} from '../controllers/itemController';

const router: Router = Router();

router.get('/', getAllItems);
router.post('/', createItem);
router.put('/:id', updateItemStatus);
router.delete('/:id', deleteItem);

export default router;
