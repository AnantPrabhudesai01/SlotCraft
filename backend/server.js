import cors from  'cors'
import dotenv from 'dotenv'
import express from 'express'
import connectDb from './config/db.js'
import authRoutes from "./routes/authRoutes.js";

dotenv.config()
connectDb()

const app = express();


app.use(
    cors({
        origin: process.env.CLIENT_URL || 'localhost:5173',
        credentials: true

    })

)

app.use(express.json())


app.get('/api/auth',authRoutes)

app.get('/api/health', (_req, res) => {
    res.json({ ok: true, service: 'Book API' });
});


const PORT = process.env.PORT || 5000;


app.listen(PORT, () => { 
    console.log(`SlotCraft Backend is running on the port number http://localhost:${PORT}`)
})