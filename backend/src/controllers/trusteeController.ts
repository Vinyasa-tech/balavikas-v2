
import {
  saveTrusteeModel,
  getTrusteesModel,
  getTrusteeByIdModel,
  updateTrusteeModel,
  deleteTrusteeModel,
} from "../models/trusteeModel";

import { validateTrustee } from "../schemas/trusteeSchema";

import {
  PutObjectCommand,
  DeleteObjectCommand,
} from "@aws-sdk/client-s3";

import { s3 } from "../config/s3";

// ================= UPLOAD PHOTO =================

const uploadTrusteePhoto = async (file: any) => {
  const safeName = file.originalname.replace(
    /[^a-zA-Z0-9._-]/g,
    "_"
  );

  const fileName = `trustees/${Date.now()}-${safeName}`;

  await s3.send(
    new PutObjectCommand({
      Bucket: process.env.BUCKET_NAME!,
      Key: fileName,
      Body: file.buffer,
      ContentType: file.mimetype,
    })
  );

  return fileName;
};

// ================= DELETE PHOTO =================

const deleteTrusteePhoto = async (photoKey: string) => {
  if (!photoKey) return;

  await s3.send(
    new DeleteObjectCommand({
      Bucket: process.env.BUCKET_NAME!,
      Key: photoKey,
    })
  );
};

// ================= SAVE TRUSTEE =================

export const saveTrustee = async (
  req: any,
  res: any
) => {
  let uploadedPhoto = "";

  try {
    const validationError = validateTrustee(req.body);

    if (validationError) {
      return res.status(400).json({
        message: validationError,
      });
    }

    if (!req.file) {
      return res.status(400).json({
        message: "Trustee photo is required",
      });
    }

    uploadedPhoto = await uploadTrusteePhoto(req.file);

    saveTrusteeModel(
      {
        trustees_name: req.body.trustees_name.trim(),
        trustees_designation: req.body.trustees_designation.trim(),
        trustees_message: req.body.trustees_message.trim(),
        trustees_photo: uploadedPhoto,
      },
      async (err: any, result: any) => {
        if (err) {
          try {
            await deleteTrusteePhoto(uploadedPhoto);
          } catch (deleteError) {
            console.error("Photo cleanup failed:", deleteError);
          }

          return res.status(500).json({
            message: "Failed to save trustee",
            error: err,
          });
        }

        return res.status(201).json({
          message: "Trustee Saved Successfully",
          id: result?.insertId,
        });
      }
    );
  } catch (error) {
    console.error("Save Trustee Error:", error);

    if (uploadedPhoto) {
      try {
        await deleteTrusteePhoto(uploadedPhoto);
      } catch (deleteError) {
        console.error("Photo cleanup failed:", deleteError);
      }
    }

    return res.status(500).json({
      message: "Trustee upload failed",
    });
  }
};

// ================= GET ALL TRUSTEES =================

export const getTrustees = (
  _req: any,
  res: any
) => {
  getTrusteesModel((err: any, result: any) => {
    if (err) {
      return res.status(500).json({
        message: "Failed to fetch trustees",
        error: err,
      });
    }

    return res.status(200).json(result);
  });
};

// ================= GET TRUSTEE BY ID =================

export const getTrusteeById = (
  req: any,
  res: any
) => {
  getTrusteeByIdModel(
    req.params.id,
    (err: any, trustee: any) => {
      if (err) {
        return res.status(500).json({
          message: "Failed to fetch trustee",
          error: err,
        });
      }

      if (!trustee) {
        return res.status(404).json({
          message: "Trustee not found",
        });
      }

      return res.status(200).json(trustee);
    }
  );
};

// ================= UPDATE TRUSTEE =================

export const updateTrustee = async (
  req: any,
  res: any
) => {
  let uploadedPhoto = "";

  try {
    const validationError = validateTrustee(req.body);

    if (validationError) {
      return res.status(400).json({
        message: validationError,
      });
    }

    getTrusteeByIdModel(
      req.params.id,
      async (findError: any, trustee: any) => {
        if (findError) {
          return res.status(500).json({
            message: "Failed to find trustee",
            error: findError,
          });
        }

        if (!trustee) {
          return res.status(404).json({
            message: "Trustee not found",
          });
        }

        try {
          let photoKey = trustee.trustees_photo;

          if (req.file) {
            uploadedPhoto = await uploadTrusteePhoto(req.file);
            photoKey = uploadedPhoto;
          }

          updateTrusteeModel(
            req.params.id,
            {
              trustees_name: req.body.trustees_name.trim(),
              trustees_designation: req.body.trustees_designation.trim(),
              trustees_message: req.body.trustees_message.trim(),
              trustees_photo: photoKey,
            },
            async (updateError: any) => {
              if (updateError) {
                if (uploadedPhoto) {
                  try {
                    await deleteTrusteePhoto(uploadedPhoto);
                  } catch (deleteError) {
                    console.error("New photo cleanup failed:", deleteError);
                  }
                }

                return res.status(500).json({
                  message: "Failed to update trustee",
                  error: updateError,
                });
              }

              if (uploadedPhoto && trustee.trustees_photo) {
                try {
                  await deleteTrusteePhoto(trustee.trustees_photo);
                } catch (deleteError) {
                  console.error("Old photo delete failed:", deleteError);
                }
              }

              return res.status(200).json({
                message: "Trustee Updated Successfully",
              });
            }
          );
        } catch (error) {
          console.error("Update Trustee Error:", error);

          if (uploadedPhoto) {
            try {
              await deleteTrusteePhoto(uploadedPhoto);
            } catch (deleteError) {
              console.error("Photo cleanup failed:", deleteError);
            }
          }

          return res.status(500).json({
            message: "Trustee update failed",
          });
        }
      }
    );
  } catch (error) {
    console.error("Update Trustee Error:", error);

    return res.status(500).json({
      message: "Trustee update failed",
    });
  }
};

// ================= DELETE TRUSTEE =================

export const deleteTrustee = (
  req: any,
  res: any
) => {
  getTrusteeByIdModel(
    req.params.id,
    async (findError: any, trustee: any) => {
      if (findError) {
        return res.status(500).json({
          message: "Failed to find trustee",
          error: findError,
        });
      }

      if (!trustee) {
        return res.status(404).json({
          message: "Trustee not found",
        });
      }

      deleteTrusteeModel(
        req.params.id,
        async (deleteError: any) => {
          if (deleteError) {
            return res.status(500).json({
              message: "Failed to delete trustee",
              error: deleteError,
            });
          }

          if (trustee.trustees_photo) {
            try {
              await deleteTrusteePhoto(trustee.trustees_photo);
            } catch (photoError) {
              console.error("Trustee photo delete failed:", photoError);
            }
          }

          return res.status(200).json({
            message: "Trustee Deleted Successfully",
          });
        }
      );
    }
  );
};
