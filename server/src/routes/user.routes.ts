import express from "express";

import {
    createProfile,
    getCurrentUser,
} from "../controllers/user.controllers";

import { requireAuth } from "@clerk/express";

const router = express.Router();


router.post(
  "/create-profile",
  requireAuth(),
  createProfile
);

router.get(
  "/me",
  requireAuth(),
  getCurrentUser
);

export default router;