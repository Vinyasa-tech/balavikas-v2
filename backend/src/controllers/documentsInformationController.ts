
import { Request, Response } from "express";
import { randomUUID } from "crypto";

import {
  PutObjectCommand,
  GetObjectCommand,
  DeleteObjectCommand,
} from "@aws-sdk/client-s3";

import { s3 } from "../config/s3";

import {
  saveDocumentsInformationModel,
  getDocumentsInformationModel,
  getDocumentsInformationByIdModel,
  updateDocumentsInformationModel,
  deleteDocumentsInformationModel,
} from "../models/documentsInformationModel";

import {
  documentsInformationSchema,
} from "../schemas/documentsInformationSchema";

// Multer request type
type MulterRequest = Request & {
  file?: Express.Multer.File;
};

const BUCKET_NAME = process.env.BUCKET_NAME!;

// Validate document ID
const getDocumentId = (req: Request): string | null => {
  const id = req.params.id;

  if (typeof id !== "string" || !/^\d+$/.test(id)) {
    return null;
  }

  return id;
};

// Generate safe S3 file name
const generateFileName = (file: Express.Multer.File) => {
  const safeName = file.originalname.replace(
    /[^a-zA-Z0-9._-]/g,
    "_"
  );

  return `documents-information/${randomUUID()}-${safeName}`;
};

// SAVE DOCUMENT
export const saveDocumentsInformation = async (
  req: MulterRequest,
  res: Response
) => {
  let uploadedFileName: string | null = null;

  try {
    const validation = documentsInformationSchema.safeParse(
      req.body
    );

    if (!validation.success) {
      return res.status(400).json({
        message: validation.error.issues[0].message,
      });
    }

    if (!req.file) {
      return res.status(400).json({
        message: "Please upload a PDF document",
      });
    }

    if (req.file.mimetype !== "application/pdf") {
      return res.status(400).json({
        message: "Only PDF documents are allowed",
      });
    }

    uploadedFileName = generateFileName(req.file);

    await s3.send(
      new PutObjectCommand({
        Bucket: BUCKET_NAME,
        Key: uploadedFileName,
        Body: req.file.buffer,
        ContentType: "application/pdf",
      })
    );

    saveDocumentsInformationModel(
      {
        title: validation.data.title,
        fileName: uploadedFileName,
      },
      async (err: any, result: any) => {
        if (err) {
          console.error("MYSQL SAVE ERROR:", err);

          // Remove uploaded file if database insertion fails
          try {
            await s3.send(
              new DeleteObjectCommand({
                Bucket: BUCKET_NAME,
                Key: uploadedFileName!,
              })
            );
          } catch (deleteError) {
            console.error("S3 CLEANUP ERROR:", deleteError);
          }

          return res.status(500).json({
            message: "Failed to save document",
          });
        }

        return res.status(201).json({
          message: "Document saved successfully",
          id: result.insertId,
        });
      }
    );
  } catch (error) {
    console.error("SAVE DOCUMENT ERROR:", error);

    // Clean up file if S3 upload succeeded but another operation failed
    if (uploadedFileName) {
      try {
        await s3.send(
          new DeleteObjectCommand({
            Bucket: BUCKET_NAME,
            Key: uploadedFileName,
          })
        );
      } catch (deleteError) {
        console.error("S3 CLEANUP ERROR:", deleteError);
      }
    }

    return res.status(500).json({
      message: "Failed to upload document",
    });
  }
};

// GET ALL DOCUMENTS
export const getDocumentsInformation = (
  req: Request,
  res: Response
) => {
  getDocumentsInformationModel((err: any, result: any) => {
    if (err) {
      console.error("GET DOCUMENTS ERROR:", err);

      return res.status(500).json({
        success: false,
        message: "Failed to fetch documents",
      });
    }

    const documents = result.map((item: any) => ({
      ...item,
      file_url: `${req.protocol}://${req.get("host")}/api/documents-information/file?key=${encodeURIComponent(item.file_name)}`,
    }));

    return res.status(200).json({
      success: true,
      data: documents,
    });
  });
};
// UPDATE DOCUMENT
export const updateDocumentsInformation = async (
  req: MulterRequest,
  res: Response
) => {
  const id = getDocumentId(req);

  if (!id) {
    return res.status(400).json({
      message: "Invalid document ID",
    });
  }

  let newFileName: string | null = null;

  try {
    const validation = documentsInformationSchema.safeParse(
      req.body
    );

    if (!validation.success) {
      return res.status(400).json({
        message: validation.error.issues[0].message,
      });
    }

    if (
      req.file &&
      req.file.mimetype !== "application/pdf"
    ) {
      return res.status(400).json({
        message: "Only PDF documents are allowed",
      });
    }

    getDocumentsInformationByIdModel(
      id,
      async (err: any, result: any) => {
        if (err) {
          console.error("FIND DOCUMENT ERROR:", err);

          return res.status(500).json({
            message: "Failed to find document",
          });
        }

        if (!result || result.length === 0) {
          return res.status(404).json({
            message: "Document not found",
          });
        }

        const existingDocument = result[0];

        try {
          let finalFileName = existingDocument.file_name;

          // Upload replacement PDF if provided
          if (req.file) {
            newFileName = generateFileName(req.file);
            finalFileName = newFileName;

            await s3.send(
              new PutObjectCommand({
                Bucket: BUCKET_NAME,
                Key: newFileName,
                Body: req.file.buffer,
                ContentType: "application/pdf",
              })
            );
          }

          updateDocumentsInformationModel(
            id,
            {
              title: validation.data.title,
              fileName: finalFileName,
            },
            async (updateError: any) => {
              if (updateError) {
                console.error("MYSQL UPDATE ERROR:", updateError);

                // Clean up newly uploaded replacement file
                if (newFileName) {
                  try {
                    await s3.send(
                      new DeleteObjectCommand({
                        Bucket: BUCKET_NAME,
                        Key: newFileName,
                      })
                    );
                  } catch (cleanupError) {
                    console.error("S3 CLEANUP ERROR:", cleanupError);
                  }
                }

                return res.status(500).json({
                  message: "Failed to update document",
                });
              }

              // Delete old file after successful database update
              if (
                newFileName &&
                existingDocument.file_name
              ) {
                try {
                  await s3.send(
                    new DeleteObjectCommand({
                      Bucket: BUCKET_NAME,
                      Key: existingDocument.file_name,
                    })
                  );
                } catch (deleteError) {
                  console.error(
                    "OLD S3 FILE DELETE ERROR:",
                    deleteError
                  );
                }
              }

              return res.status(200).json({
                message: "Document updated successfully",
              });
            }
          );
        } catch (uploadError) {
          console.error("S3 UPDATE ERROR:", uploadError);

          // Clean up replacement file if necessary
          if (newFileName) {
            try {
              await s3.send(
                new DeleteObjectCommand({
                  Bucket: BUCKET_NAME,
                  Key: newFileName,
                })
              );
            } catch (cleanupError) {
              console.error("S3 CLEANUP ERROR:", cleanupError);
            }
          }

          return res.status(500).json({
            message: "Failed to upload replacement document",
          });
        }
      }
    );
  } catch (error) {
    console.error("UPDATE DOCUMENT ERROR:", error);

    return res.status(500).json({
      message: "Failed to update document",
    });
  }
};

// DELETE DOCUMENT
export const deleteDocumentsInformation = (
  req: Request,
  res: Response
) => {
  const id = getDocumentId(req);

  if (!id) {
    return res.status(400).json({
      message: "Invalid document ID",
    });
  }

  getDocumentsInformationByIdModel(
    id,
    async (err: any, result: any) => {
      if (err) {
        console.error("FIND DOCUMENT ERROR:", err);

        return res.status(500).json({
          message: "Failed to find document",
        });
      }

      if (!result || result.length === 0) {
        return res.status(404).json({
          message: "Document not found",
        });
      }

      const document = result[0];

      try {
        // Delete file from Linode Object Storage
        if (document.file_name) {
          await s3.send(
            new DeleteObjectCommand({
              Bucket: BUCKET_NAME,
              Key: document.file_name,
            })
          );
        }

        // Delete database record
        deleteDocumentsInformationModel(
          id,
          (deleteError: any) => {
            if (deleteError) {
              console.error("MYSQL DELETE ERROR:", deleteError);

              return res.status(500).json({
                message: "File deleted, but database deletion failed",
              });
            }

            return res.status(200).json({
              message: "Document deleted successfully",
            });
          }
        );
      } catch (storageError) {
        console.error("S3 DELETE ERROR:", storageError);

        return res.status(500).json({
          message: "Failed to delete document from storage",
        });
      }
    }
  );
};

// VIEW / OPEN PDF FROM LINODE
export const getDocumentsInformationFile = async (
  req: Request,
  res: Response
) => {
  try {
    const key =
      typeof req.query.key === "string" ? req.query.key : "";

    // Validate document storage key
    if (
      !key.startsWith("documents-information/") ||
      key.includes("..")
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid document key",
      });
    }

    const result = await s3.send(
      new GetObjectCommand({
        Bucket: BUCKET_NAME,
        Key: key,
      })
    );

    if (!result.Body) {
      return res.status(404).json({
        success: false,
        message: "PDF file not found",
      });
    }

    res.setHeader("Content-Type", "application/pdf");
    res.setHeader(
      "Content-Disposition",
      'inline; filename="document.pdf"'
    );
    res.setHeader("Cache-Control", "private, no-store");

    const stream = result.Body as NodeJS.ReadableStream;

    stream.on("error", (error: any) => {
      console.error("PDF STREAM ERROR:", error);

      if (!res.headersSent) {
        res.status(500).end("Unable to open PDF");
      } else {
        res.destroy(error);
      }
    });

    stream.pipe(res);
  } catch (error) {
    console.error("VIEW DOCUMENT PDF ERROR:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to open PDF from Linode",
    });
  }
};