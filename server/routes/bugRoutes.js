
import express from 'express';

import {
    createBug,
    getBugs,
    getBugById,
    updateBug,
    deleteBug,
    getBugStats
} from '../controllers/bugController.js';

const router = express.Router();


router.get('/stats', getBugStats);


router.post('/', createBug);
router.get('/', getBugs);
router.get('/:id', getBugById);
router.put('/:id', updateBug);
router.delete('/:id', deleteBug);

export default router;
