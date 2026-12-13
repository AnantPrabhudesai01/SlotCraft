import express from 'express';
import { getmet, login, register, updateAvailability, updateProfile } from '../controllers/authController';
import auth from '../middleware/auth'


const router = express.Router()


router.post('/register', register)
router.post('login', login);
router.get('/me', auth, getmet);
router.put('/Profile', auth, updateProfile)
router.put('/availability',auth, updateAvailability)


export default router;