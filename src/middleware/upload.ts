import multer from 'multer';
import path from 'path';
const storage = multer.diskStorage({
    // Resolve from this file, not the process cwd, so it works from src/ (ts-node) and dist/ (node)
    destination: path.resolve(__dirname, '../../upload/images'),
    filename: (req, file, cb) => {
        return cb(null, `${file.fieldname}_${Date.now()}${path.extname(file.originalname)}`);
    }
});

const upload = multer({ storage: storage });

export default upload;


