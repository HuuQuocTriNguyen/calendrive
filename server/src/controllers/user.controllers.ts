import { Request, Response } from "express";

import User from "../models/user";

/* =========================
   CREATE PROFILE
========================= */

export const createProfile = async (
  req: Request,
  res: Response
) => {
  try {
    const {
      fullName,
      email,
      phone,
      cccd,
      avatar,
      role,
    } = req.body;

    const clerkId = req.auth.userId;

    // Check existing user
    const existingUser = await User.findOne({
      clerkId,
    });

    if (existingUser) {
      return res.status(200).json(existingUser);
    }

    // Create new user
    const user = await User.create({
      clerkId,
      fullName,
      email,
      phone,
      cccd,
      avatar,
      role: role || "student",
    });

    return res.status(201).json(user);
  } catch (error) {
    console.error("CREATE PROFILE ERROR:", error);

    return res.status(500).json({
      message: "Failed to create profile",
    });
  }
};

/* =========================
   GET CURRENT USER
========================= */

export const getCurrentUser = async (
  req: Request,
  res: Response
) => {
  try {
    const clerkId = req.auth.userId;

    const user = await User.findOne({
      clerkId,
    });

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    return res.status(200).json(user);
  } catch (error) {
    console.error("GET USER ERROR:", error);

    return res.status(500).json({
      message: "Failed to fetch user",
    });
  }
};

/* =========================
   UPDATE USER PROFILE
========================= */

export const updateProfile = async (
  req: Request,
  res: Response
) => {
  try {
    const clerkId = req.auth.userId;

    const {
      fullName,
      phone,
      cccd,
      avatar,
    } = req.body;

    const updatedUser = await User.findOneAndUpdate(
      { clerkId },
      {
        fullName,
        phone,
        cccd,
        avatar,
      },
      {
        new: true,
      }
    );

    if (!updatedUser) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    return res.status(200).json(updatedUser);
  } catch (error) {
    console.error("UPDATE PROFILE ERROR:", error);

    return res.status(500).json({
      message: "Failed to update profile",
    });
  }
};