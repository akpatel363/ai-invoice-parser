import express, { Router } from "express";
import multer from "multer";
import { uploadInvoice } from "../controllers/invoiceController";

const router: Router = express.Router();

const upload = multer({
  storage: multer.memoryStorage(),
  fileFilter: (_req, file, cb) => {
    if (file.mimetype === "application/pdf") {
      cb(null, true);
    } else {
      cb(new Error("Only PDF files are allowed!"));
    }
  },
});

router.post("/upload", upload.single("file"), uploadInvoice);

export default router;
