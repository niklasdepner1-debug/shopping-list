import express, { Application, Request, Response } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { connectDatabase } from './config/database';
import itemRoutes from './routes/itemRoutes';

dotenv.config();

const app: Application = express();
const PORT: number = parseInt(process.env.PORT || '5000', 10);

app.use(cors());
app.use(express.json());

app.use('/items', itemRoutes);

app.get('/health', (_req: Request, res: Response) => {
    res.status(200).json({ status: 'OK', message: 'Server läuft' });
});

app.use((_req: Request, res: Response) => {
    res.status(404).json({ message: 'Diese Route existiert nicht' });
});

const startServer = async (): Promise<void> => {
    try {
        await connectDatabase();
        app.listen(PORT, () => {
            console.log(`Server läuft auf http://localhost:${PORT}`);
        });
    } catch (error) {
        console.error('Server konnte nicht gestartet werden:', error);
        process.exit(1);
    }
};

startServer();
