import { Router } from 'express';
import isLoggedIn from '../middleware/isLoggedIn.js';
import {getLocations, addLocation, deleteLocation} from '../controllers/locationController.js';

const router = Router();

router.get("/", isLoggedIn, getLocations);
router.post("/", isLoggedIn, addLocation);
router.delete("/:id", isLoggedIn, deleteLocation);

export default router;