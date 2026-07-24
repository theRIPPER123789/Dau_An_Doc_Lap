const express = require('express');
const fs = require('fs');
const cloudinary = require('./utils/cloudinary');
const upload = require('./middleware/multer');
const cors = require("cors");

const app = express();
const port = 3000;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => {
  res.send('Server Dấu Ấn Độc Lập đang chạy');
});

app.post("/upload", upload.single("image"), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Chưa chọn file để upload",
      });
    }

    const result = await cloudinary.uploader.upload(req.file.path, {
      folder: "dau_an_doc_lap"
    });

    if (fs.existsSync(req.file.path)) {
      fs.unlinkSync(req.file.path);
    }

    return res.status(200).json({
      success: true,
      message: "Upload thành công!",
      data: result,
    });
  } catch (err) {
    console.error("Cloudinary upload error:", err);
    if (req.file && fs.existsSync(req.file.path)) {
      fs.unlinkSync(req.file.path);
    }
    return res.status(500).json({
      success: false,
      message: "Lỗi khi upload ảnh lên Cloudinary",
      error: err.message,
    });
  }
});

app.listen(port, () => {
  console.log(`Server listening on http://localhost:${port}`);
});