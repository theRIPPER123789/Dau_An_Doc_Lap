const express = require('express');
const upload = require('./utils/cloudinary');
const multer = require('./middleware/multer');
const cors = require("cors");

const app = express()
const port = 3000
app.use(cors())

app.get('/', (req, res) => {
  res.send('my name is Nhan')
})

app.post("/upload", upload.single("image"), (req, res) => {
  cloudinary.uploader.upload(req.file.path, (err, result) => {
    if (err) {
      console.log(err);
      return res.status(500).json({
        success: false,
        message: "Error",
      });
    }

    res.status(200).json({
      success: true,
      message: "Uploaded!",
      data: result,
    });
  });
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})