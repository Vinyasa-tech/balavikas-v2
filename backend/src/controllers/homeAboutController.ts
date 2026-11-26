
import {
  PutObjectCommand,
  DeleteObjectCommand,
} from "@aws-sdk/client-s3";

import { randomUUID } from "crypto";

import { s3 } from "../config/s3";

import {
  getHomeAboutModel,
  getHomeAboutByIdModel,
  saveHomeAboutModel,
  updateHomeAboutModel,
  deleteHomeAboutModel,
} from "../models/homeAboutModel";

import { validateHomeAbout } from "../schemas/homeAboutSchema";

// ============================================
// GET HOME ABOUT
// ============================================

export const getHomeAbout = (
  _req: any,
  res: any
) => {
  getHomeAboutModel((err: any, result: any[]) => {
    if (err) {
      return res.status(500).json({
        message: "Failed to fetch Home About",
        error: err,
      });
    }

    res.json(result?.[0] || null);
  });
};

// ============================================
// SAVE HOME ABOUT
// ============================================

export const saveHomeAbout = async (
  req: any,
  res: any
) => {
  try {
    const error = validateHomeAbout(req.body);

    if (error) {
      return res.status(400).json({
        message: error,
      });
    }

    if (!req.file) {
      return res.status(400).json({
        message: "School Image is Required",
      });
    }

    const fileName =
      `${randomUUID()}-${Date.now()}-${req.file.originalname.replace(/[^a-zA-Z0-9._-]/g, "_")}`;

    // Upload to Linode
    await s3.send(
      new PutObjectCommand({
        Bucket: process.env.BUCKET_NAME!,
        Key: fileName,
        Body: req.file.buffer,
        ContentType: req.file.mimetype,
      })
    );

    // Save MySQL
    saveHomeAboutModel(
      {
        school_heading: req.body.school_heading,
        content: req.body.content,
        school_photo: fileName,
      },
      (err: any, result: any) => {
        if (err) {
          return res.status(500).json({
            message: "Home About Database Save Failed",
            error: err,
          });
        }

        res.status(201).json({
          message: "Home About Saved Successfully",
          id: result.insertId,
          school_heading: req.body.school_heading,
          content: req.body.content,
          school_photo: fileName,
        });
      }
    );

  } catch (error) {
    console.error("Save Home About Error:", error);

    res.status(500).json({
      message: "Home About Upload Failed",
    });
  }
};

// ============================================
// UPDATE HOME ABOUT
// ============================================

export const updateHomeAbout = async (
  req: any,
  res: any
) => {
  try {
    const id = Number(req.params.id);

    if (!id || !Number.isInteger(id)) {
      return res.status(400).json({
        message: "Valid Home About ID is Required",
      });
    }

    const error = validateHomeAbout(req.body);

    if (error) {
      return res.status(400).json({
        message: error,
      });
    }

    getHomeAboutByIdModel(
      id,
      async (err: any, existing: any) => {
        try {
          if (err) {
            return res.status(500).json({
              message: "Failed to find Home About",
              error: err,
            });
          }

          if (!existing) {
            return res.status(404).json({
              message: "Home About Not Found",
            });
          }

          // Keep old image if no new image selected
          let schoolPhoto = existing.school_photo;

          if (req.file) {
            const fileName =
              `${randomUUID()}-${Date.now()}-${req.file.originalname.replace(/[^a-zA-Z0-9._-]/g, "_")}`;

            await s3.send(
              new PutObjectCommand({
                Bucket: process.env.BUCKET_NAME!,
                Key: fileName,
                Body: req.file.buffer,
                ContentType: req.file.mimetype,
              })
            );

            schoolPhoto = fileName;
          }

          updateHomeAboutModel(
            id,
            {
              school_heading: req.body.school_heading,
              content: req.body.content,
              school_photo: schoolPhoto,
            },
            async (updateError: any, result: any) => {
              if (updateError) {
                return res.status(500).json({
                  message: "Home About Update Failed",
                  error: updateError,
                });
              }

              if (result.affectedRows === 0) {
                return res.status(404).json({
                  message: "Home About Not Found",
                });
              }

              // Delete previous image only after successful DB update
              if (
                req.file &&
                existing.school_photo
              ) {
                try {
                  await s3.send(
                    new DeleteObjectCommand({
                      Bucket: process.env.BUCKET_NAME!,
                      Key: existing.school_photo,
                    })
                  );
                } catch (deleteError) {
                  console.error(
                    "Old Home About image delete failed:",
                    deleteError
                  );
                }
              }

              res.json({
                message: "Home About Updated Successfully",
                id,
                school_heading: req.body.school_heading,
                content: req.body.content,
                school_photo: schoolPhoto,
              });
            }
          );

        } catch (uploadError) {
          console.error("Home About Upload Error:", uploadError);

          res.status(500).json({
            message: "Home About Image Upload Failed",
          });
        }
      }
    );

  } catch (error) {
    console.error("Update Home About Error:", error);

    res.status(500).json({
      message: "Home About Update Failed",
    });
  }
};

// ============================================
// DELETE HOME ABOUT
// ============================================

export const deleteHomeAbout = (
  req: any,
  res: any
) => {
  const id = Number(req.params.id);

  if (!id || !Number.isInteger(id)) {
    return res.status(400).json({
      message: "Valid Home About ID is Required",
    });
  }

  getHomeAboutByIdModel(
    id,
    async (err: any, existing: any) => {
      if (err) {
        return res.status(500).json({
          message: "Failed to find Home About",
          error: err,
        });
      }

      if (!existing) {
        return res.status(404).json({
          message: "Home About Not Found",
        });
      }

      deleteHomeAboutModel(
        id,
        async (deleteError: any) => {
          if (deleteError) {
            return res.status(500).json({
              message: "Home About Delete Failed",
              error: deleteError,
            });
          }

          if (existing.school_photo) {
            try {
              await s3.send(
                new DeleteObjectCommand({
                  Bucket: process.env.BUCKET_NAME!,
                  Key: existing.school_photo,
                })
              );
            } catch (error) {
              console.error(
                "Linode Image Delete Failed:",
                error
              );
            }
          }

          res.json({
            message: "Home About Deleted Successfully",
          });
        }
      );
    }
  );
};
