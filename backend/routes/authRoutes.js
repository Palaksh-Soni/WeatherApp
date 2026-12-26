import { Router } from 'express';
import {register, login, logout, getCurrentUser} from '../controllers/authController.js';
import validateRegistration from '../middleware/validateRegistration.js';
import isLoggedIn from '../middleware/isLoggedIn.js';

const router = Router();

router.post("/register", validateRegistration,register);
router.post("/login", login);
router.post("/logout", isLoggedIn, logout);
router.get("/me", isLoggedIn, getCurrentUser);

export default router;