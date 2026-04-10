import express from "express";
import cors from "cors";
import instrumentosRoutes from './Routes/instrumentos.js';

const app = express();

app.use(cors());
app.use(express.json());
app.use('/api', instrumentosRoutes);

// Iniciar o servidor
const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
});