import express from 'express';
import {
    getInstrumentos,
    getInstrumentosById, 
    postInstrumentos, 
    putInstrumentos, 
    deleteInstrumentos
} from '../Controllers/instrumentos.js';

const router = express.Router();

router.get('/instrumentos', getInstrumentos);
router.get('/instrumentos/:idinstrumentos', getInstrumentosById);
router.post('/instrumentos', postInstrumentos);
router.put('/instrumentos/:idinstrumentos', putInstrumentos);
router.delete('/instrumentos/:idinstrumentos', deleteInstrumentos);

export default router;