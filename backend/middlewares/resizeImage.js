import sharp from "sharp";
import path from "path";
import fs from "fs";

export const resizeImage = (width = 300, height = 300) => {
  return async (req, res, next) => {
    if (!req.file) return next(); // nếu không có file → next

    // chỉ resize nếu là image
    if (req.file.mimetype.startsWith("image")) {
      const ext = path.extname(req.file.filename);
      const name = path.basename(req.file.filename, ext);
      const thumbFilename = `${name}-thumb${ext}`;
      const thumbPath = path.join("uploads", thumbFilename);

      // resize và lưu thumbnail
      await sharp(req.file.path)
        .resize(width, height)
        .toFile(thumbPath);

      // thêm đường dẫn thumbnail vào req.file
      req.file.thumbnail = `/uploads/${thumbFilename}`;
    }

    next();
  };
};
