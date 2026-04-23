const multer = require("multer")
const path = require('path')

const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, 'image/')
    },

    filename: function (req, file, cb) {
        cb(null, `cover-${Date.now()}${path.extname(file.originalname)}`)
    }
})

const upload = multer({ storage: storage })
    fileFilter = function (req, file, cb) {
        const acceptedTypes = ['image/jpeg', 'image/jpg', 'image/png']
        if (!acceptedTypes.includes(file.mimetype)) {
            cb(null, false)
            return cb(new Error('Only jpeg, jpg, and png are allowed'))
        }

        const fileSize = parseInt(req.headers['content-length'])
        const maxSize = 2 * 1024 * 1024
        if (fileSize > maxSize) {
            cb(null, false)
            return cb(new Error('File size exceeds the 2MB limit'))
        }

        cb(null, true)
    }

module.exports = upload
