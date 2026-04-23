const coffeModel = require('../models').coffe
const { Op } = require('sequelize')
const fs = require('fs')
const path = require('path')
const upload = require('./upload-image').single('image')

exports.getAllCoffes = async (req, res) => {
    let coffe = await coffeModel.findAll()
    return res.json({
        success: true,
        data: coffe,
        message: 'All coffes retrieved successfully'
    })
}

exports.getCoffeById = async (req, res) => {
    try {
        const coffe_id = Number(req.params.id);

        const coffe = await coffeModel.findOne({
            where: { coffe_id }
        });

        if (!coffe) {
            return res.status(404).json({
                success: false,
                message: `Coffee with ID ${coffe_id} does not exist`
            });
        }

        return res.json({
            success: true,
            data: coffe,
            message: `Coffee with ID ${coffe_id} retrieved successfully`
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


exports.addCoffe = async (req, res) => {
    upload(req, res, async error => {
        try {
            if (error) {
                return res.status(400).json({ success: false, message: error });
            }
            if (!req.file) {
                return res.status(400).json({ success: false, message: "Nothing to upload" });
            }

            const newCoffe = {
                name: req.body.name,
                size: req.body.size,
                price: req.body.price,
                image: req.file.filename
            };

            const created = await coffeModel.create(newCoffe);

            return res.json({
                success: true,
                data: created,
                message: "New coffee has been inserted"
            });

        } catch (error) {
            return res.status(500).json({
                success: false,
                message: error.message
            });
        }
    });
};


exports.updateCoffe = async (req, res) => {
    upload(req, res, async error => {
        try {

            if (error) {
                return res.json({ message: error });
            }

            const coffe_id = Number(req.params.id);

            let newCoffe = {
                name: req.body.name,
                size: req.body.size,
                price: req.body.price,
            };

            if (req.file) {
                const selected = await coffeModel.findOne({ where: { coffe_id } });

                if (!selected) {
                    return res.status(404).json({
                        success: false,
                        message: "Image not found"
                    });
                }

                const oldImage = selected.image;
                const pathImage = path.join(__dirname, "../image", oldImage);

                if (fs.existsSync(pathImage)) {
                    fs.unlinkSync(pathImage);
                }

                newCoffe.image = req.file.filename;
            }

            await coffeModel.update(newCoffe, { where: { coffe_id } });
            const updatedCoffe = await coffeModel.findOne({ where: { coffe_id } });

            return res.json({
                success: true,
                data: updatedCoffe,
                message: "Data coffe has been updated"
            });

        } catch (error) {
            return res.json({
                success: false,
                message: error.message
            });
        }
    });
};


exports.deleteCoffe = async (req, res) => {
    try {
        const coffe_id = Number(req.params.id);

        const coffe = await coffeModel.findOne({
            where: { coffe_id }
        });

        if (!coffe) {
            return res.status(404).json({
                success: false,
                message: `Coffee with ID ${coffe_id} does not exist`
            });
        }

        const oldImage = coffe.image;
        const imagePath = path.join(__dirname, "../image", oldImage);

        if (fs.existsSync(imagePath)) {
            fs.unlinkSync(imagePath);
        }

        await coffeModel.destroy({
            where: { coffe_id }
        });

        return res.json({
            success: true,
            message: `Coffee with ID ${coffe_id} deleted successfully`
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};
