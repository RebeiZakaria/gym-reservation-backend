import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';

import equipmentRoutes from './routes/equipment.route.js';
import authRoutes from './routes/auth.route.js';
import equipmentPurchaseRoutes from './routes/equipmentpurchase.route.js';
import subscriptionRoutes from './routes/usersubscription.route.js';
import subscriptionPlanRoutes from './routes/subscriptionplan.route.js';
import courseRoutes from './routes/course.route.js';
import reservationRoutes from './routes/reservation.route.js';
import notificationRoutes from './routes/notification.route.js';
import statistiqueRoutes from './routes/statistique.routes.js';
import chatRoutes from './routes/chat.route.js';

// ✅ dotenv doit être chargé EN PREMIER
dotenv.config();

const app = express();

// ✅ CORS doit être avant les routes
app.use(cors({
    origin: '*',
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization'],
}));

app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// ✅ Route healthcheck pour Docker
app.get('/health', (req, res) => {
    res.status(200).json({ status: 'ok' });
});

app.get('/', (req, res) => {
    res.send("hello from node Api");
});

// Routes
app.use("/api/equipments", equipmentRoutes);
app.use('/api/equipment-purchases', equipmentPurchaseRoutes);
app.use('/api/user', authRoutes);
app.use('/api/user-subscriptions', subscriptionRoutes);
app.use('/api/subscription-plans', subscriptionPlanRoutes);
app.use('/api/courses', courseRoutes);
app.use('/api/reservations', reservationRoutes);
app.use('/api/notifications', notificationRoutes);
app.use('/api/statistiques', statistiqueRoutes);
app.use('/api', chatRoutes);

// ✅ PORT et MONGODB_URI depuis les variables d'environnement
const PORT = process.env.PORT || 3000;
const MONGODB_URI = process.env.MONGODB_URI;

mongoose.connect(MONGODB_URI)
    .then(() => {
        console.log("Connected to database!");
        app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`);
        });
    })
    .catch((error) => {
        console.log("Connection failure:", error);
    });
