
import {
  PutObjectCommand,
  GetObjectCommand,
  DeleteObjectCommand,
} from "@aws-sdk/client-s3";

import { s3 } from "../config/s3";

import {
  saveResultAcademicsModel,
  getResultAcademicsModel,
  getResultAcademicsByIdModel,
  updateResultAcademicsModel,
  deleteResultAcademicsModel,
} from "../models/resultAcademicsModel";

const BUCKET_NAME = process.env.BUCKET_NAME!;

// ================= SAVE RESULT DOCUMENT =================

export const saveResultAcademics = async (req: any, res: any) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Please upload a PDF document",
      });
    }

    if (req.file.mimetype !== "application/pdf") {
      return res.status(400).json({
        success: false,
        message: "Only PDF files are allowed",
      });
    }

    const safeName = req.file.originalname.replace(
      /[^a-zA-Z0-9._-]/g,
      "_"
    );

    const fileName = `result-academics/${Date.now()}-${safeName}`;

    await s3.send(
      new PutObjectCommand({
        Bucket: BUCKET_NAME,
        Key: fileName,
        Body: req.file.buffer,
        ContentType: "application/pdf",
      })
    );

    saveResultAcademicsModel(
      {
        title: req.body.title,
        fileName: fileName,
      },
      async (err: any, result: any) => {
        if (err) {
          console.error("SAVE RESULT DB ERROR:", err);

          try {
            await s3.send(
              new DeleteObjectCommand({
                Bucket: BUCKET_NAME,
                Key: fileName,
              })
            );
          } catch (deleteError) {
            console.error("LINODE CLEANUP ERROR:", deleteError);
          }

          return res.status(500).json({
            success: false,
            message: "Failed to save result document",
          });
        }

        return res.status(201).json({
          success: true,
          message: "Result document saved successfully",
          data: {
            id: result.insertId,
            title: req.body.title,
            fileName,
          },
        });
      }
    );
  } catch (err) {
    console.error("SAVE RESULT ERROR:", err);

    return res.status(500).json({
      success: false,
      message: "Upload failed",
    });
  }
};

// ================= GET RESULT DOCUMENTS =================

export const getResultAcademics = (req: any, res: any) => {
  getResultAcademicsModel((err: any, result: any) => {
    if (err) {
      console.error("GET RESULT ERROR:", err);

      return res.status(500).json({
        success: false,
        message: "Failed to fetch result documents",
      });
    }

    const documents = result.map((item: any) => ({
      id: item.id,
      title: item.title,
      fileName: item.file_name,
      fileUrl: `${req.protocol}://${req.get("host")}/api/result-academics/file?key=${encodeURIComponent(item.file_name)}`,
    }));

    return res.status(200).json({
      success: true,
      data: documents,
    });
  });
};

// ================= VIEW PDF FROM LINODE =================

export const getResultAcademicFile = async (req: any, res: any) => {
  try {
    const key =
      typeof req.query.key === "string" ? req.query.key : "";

    if (
      !key.startsWith("result-academics/") ||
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

    res.setHeader(
      "Content-Type",
      result.ContentType || "application/pdf"
    );

    res.setHeader(
      "Content-Disposition",
      'inline; filename="academic-document.pdf"'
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
  } catch (err) {
    console.error("VIEW RESULT PDF ERROR:", err);

    return res.status(500).json({
      success: false,
      message: "Unable to open PDF from Linode",
    });
  }
};

// ================= UPDATE RESULT DOCUMENT =================

export const updateResultAcademics = async (req: any, res: any) => {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid document ID",
      });
    }

    getResultAcademicsByIdModel(
      id,
      async (err: any, result: any) => {
        if (err) {
          return res.status(500).json({
            success: false,
            message: "Failed to find document",
          });
        }

        if (!result || result.length === 0) {
          return res.status(404).json({
            success: false,
            message: "Document not found",
          });
        }

        const existing = result[0];
        let fileName = existing.file_name;

        try {
          if (req.file) {
            if (req.file.mimetype !== "application/pdf") {
              return res.status(400).json({
                success: false,
                message: "Only PDF files are allowed",
              });
            }

            const safeName = req.file.originalname.replace(
              /[^a-zA-Z0-9._-]/g,
              "_"
            );

            fileName = `result-academics/${Date.now()}-${safeName}`;

            await s3.send(
              new PutObjectCommand({
                Bucket: BUCKET_NAME,
                Key: fileName,
                Body: req.file.buffer,
                ContentType: "application/pdf",
              })
            );
          }

          updateResultAcademicsModel(
            id,
            {
              title: req.body.title,
              fileName,
            },
            async (updateErr: any) => {
              if (updateErr) {
                if (req.file) {
                  try {
                    await s3.send(
                      new DeleteObjectCommand({
                        Bucket: BUCKET_NAME,
                        Key: fileName,
                      })
                    );
                  } catch (cleanupError) {
                    console.error("NEW FILE CLEANUP ERROR:", cleanupError);
                  }
                }

                return res.status(500).json({
                  success: false,
                  message: "Failed to update document",
                });
              }

              if (req.file && existing.file_name) {
                try {
                  await s3.send(
                    new DeleteObjectCommand({
                      Bucket: BUCKET_NAME,
                      Key: existing.file_name,
                    })
                  );
                } catch (deleteError) {
                  console.error("OLD FILE DELETE ERROR:", deleteError);
                }
              }

              return res.status(200).json({
                success: true,
                message: "Result document updated successfully",
              });
            }
          );
        } catch (uploadError) {
          console.error("UPDATE RESULT FILE ERROR:", uploadError);

          return res.status(500).json({
            success: false,
            message: "Failed to upload replacement document",
          });
        }
      }
    );
  } catch (err) {
    console.error("UPDATE RESULT ERROR:", err);

    return res.status(500).json({
      success: false,
      message: "Update failed",
    });
  }
};

// ================= DELETE RESULT DOCUMENT =================

export const deleteResultAcademics = (req: any, res: any) => {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({
      success: false,
      message: "Invalid document ID",
    });
  }

  getResultAcademicsByIdModel(
    id,
    async (err: any, result: any) => {
      if (err) {
        return res.status(500).json({
          success: false,
          message: "Failed to find document",
        });
      }

      if (!result || result.length === 0) {
        return res.status(404).json({
          success: false,
          message: "Document not found",
        });
      }

      const fileName = result[0].file_name;

      try {
        await s3.send(
          new DeleteObjectCommand({
            Bucket: BUCKET_NAME,
            Key: fileName,
          })
        );

        deleteResultAcademicsModel(id, (deleteErr: any) => {
          if (deleteErr) {
            return res.status(500).json({
              success: false,
              message: "File deleted, but database deletion failed",
            });
          }

          return res.status(200).json({
            success: true,
            message: "Result document deleted successfully",
          });
        });
      } catch (deleteError) {
        console.error("DELETE RESULT FILE ERROR:", deleteError);

        return res.status(500).json({
          success: false,
          message: "Failed to delete document from Linode",
        });
      }
    }
  );
};
