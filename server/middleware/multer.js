const multer = require("multer");
const os = require("os");
const path = require("path");

// Cấu hình nơi lưu trữ file tạm khi upload
const storage = multer.diskStorage({
  // Thiết lập thư mục lưu file tạm bằng thư mục temp của hệ điều hành
  destination: (req, file, cb) => {
    cb(null, os.tmpdir());
  },
  // Thiết lập tên file khi lưu vào máy chủ tạm
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    const ext = path.extname(file.originalname);
    cb(null, file.fieldname + "-" + uniqueSuffix + ext);
  },
});

const upload = multer({ storage: storage });

module.exports = upload;