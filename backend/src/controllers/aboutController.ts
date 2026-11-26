import {
  saveAboutModel,
  getAboutModel,
  updateAboutModel,
  deleteAboutModel,
} from "../models/aboutModel";

import { PutObjectCommand } from "@aws-sdk/client-s3";
import { s3 } from "../config/s3";

// SAVE ABOUT
export const saveAbout = async (req: any, res: any) => {
  try {
    const file = req.file;

    if (!file) {
      return res.status(400).json({
        message: "School photo required",
      });
    }

    const fileName = `${Date.now()}-${file.originalname}`;

    await s3.send(
      new PutObjectCommand({
        Bucket: process.env.BUCKET_NAME,
        Key: fileName,
        Body: file.buffer,
        ContentType: file.mimetype,
      })
    );

    saveAboutModel(
      {
        schoolName: req.body.schoolName,
        quote: req.body.quote,
        content: req.body.content,
        vision: req.body.vision,
        mission: req.body.mission,
        schoolPhoto: fileName,
      },
      (err: any) => {
        if (err) {
          return res.status(500).json(err);
        }

        return res.json({
          message: "School About saved successfully",
        });
      }
    );
  } catch (error) {
    console.log(error);

    return res.status(500).json({
      message: "School photo upload failed",
    });
  }
};

// UPDATE ABOUT
export const updateAbout = async (req: any, res: any) => {
  try {
    let photoKey = req.body.oldPhoto;

    if (req.file) {
      const fileName = `${Date.now()}-${req.file.originalname}`;

      await s3.send(
        new PutObjectCommand({
          Bucket: process.env.BUCKET_NAME,
          Key: fileName,
          Body: req.file.buffer,
          ContentType: req.file.mimetype,
        })
      );

      photoKey = fileName;
    }

    updateAboutModel(
      req.body.id,
      {
        schoolName: req.body.schoolName,
        quote: req.body.quote,
        content: req.body.content,
        vision: req.body.vision,
        mission: req.body.mission,
        schoolPhoto: photoKey,
      },
      (err: any) => {
        if (err) {
          return res.status(500).json(err);
        }

        return res.json({
          message: "School About updated successfully",
        });
      }
    );
  } catch (error) {
    console.log(error);

    return res.status(500).json({
      message: "School About update failed",
    });
  }
};

// GET ABOUT
export const getAbout = (_req: any, res: any) => {
  getAboutModel((err: any, result: any) => {
    if (err) {
      return res.status(500).json(err);
    }

    return res.json(result[0] || null);
  });
};

// DELETE ABOUT
export const deleteAbout = (_req: any, res: any) => {
  deleteAboutModel((err: any) => {
    if (err) {
      return res.status(500).json(err);
    }

    return res.json({
      message: "School About deleted successfully",
    });
  });
};