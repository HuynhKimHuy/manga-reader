import multer from 'multer';
import fs from 'fs';
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        fs.mkdirSync('uploads', { recursive: true });
    },

    filename: function (req, file, cb) {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9)
        cb(null, file.fieldname + '-' + uniqueSuffix)
    }
})

const upload = multer({ storage: storage })