import express from 'express'
let userRoute = express.Router()
import {getAccessToken, login, profile, signUp,logout} from '../controllers/user.controller.js';
import { authMiddleware } from '../middleware/auth.middleware.js';


userRoute.post('/signup',signUp)
userRoute.post('/login',login)
userRoute.get('/profile',authMiddleware,  profile)
userRoute.get('/logout',authMiddleware,  logout)
userRoute.get('/refresh-token',getAccessToken)
export default userRoute;





