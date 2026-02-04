import mongoose from 'mongoose';

export const connectDatabase = async (): Promise<void> => {
    const mongoUri = process.env.MONGODB_URI;

    if (!mongoUri) {
        throw new Error('MONGODB_URI fehlt in den Umgebungsvariablen');
    }

    try {
        await mongoose.connect(mongoUri);
        console.log('MongoDB verbunden');
    } catch (error) {
        console.error('MongoDB Verbindungsfehler:', error);
        process.exit(1);
    }
};
