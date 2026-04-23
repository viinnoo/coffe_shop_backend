const { raw } = require('mysql2');
const order_detailModel = require('../models').order_detail;
const coffeModel = require('../models').coffe;
const orderListModel = require('../models').order_list;
const { Op, fn, col, where: seqWhere } = require('sequelize');

console.log(typeof order_detailModel);
console.log(typeof coffeModel);
console.log(typeof orderListModel);
exports.getAllOrderDetails = async (req, res) => {
    let order_detail = await order_detailModel.findAll()
    return res.json({
        success: true,
        data: order_detail,
        message: 'All order details retrieved successfully'
    })
}

exports.getOrderDetailById = async (req, res) => {
    try {
        const buying_id = Number(req.params.id);

        const buying = await order_detailModel.findOne({
            where: { buying_id }
        });

        if (!buying) {
            return res.status(404).json({
                success: false,
                message: `Laporan with ID ${buying_id} does not exist`
            });
        }

        return res.json({
            success: true,
            data: buying,
            message: `Laporan with ID ${buying_id} retrieved successfully`
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

exports.addOrderDetail = async (req, res) => {
    try {
        const newOrderDetail = {
            order_id: req.body.order_id,
            coffe_id: req.body.coffe_id,
            quantity: req.body.quantity,
            price: req.body.price
        };                        
        const created = await order_detailModel.create(newOrderDetail);

        return res.json({
            success: true,
            data: created,
            message: "New order detail added successfully"
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

exports.updateOrderDetail = async (req, res) => {
    let buying_id = Number(req.params.id);
    let newOrderDetail = {
        buying_id: buying_id,
        order_id: req.body.order_id,
        coffe_id: req.body.coffe_id,
        quantity: req.body.quantity,
        price: req.body.price
    }
    await order_detailModel.update(newOrderDetail, {where: {buying_id}})
    return res.json({
        success: true,
        data: newOrderDetail,
        message: `Buying detail with ID ${buying_id} updated successfully`
    })
}

exports.deleteOrderDetail = async (req, res) => {
    try {
        const buying_id = Number(req.params.id);
        const buying = await order_detailModel.findOne({ where: { buying_id } });

        if (!buying) {
            return res.status(404).json({
                success: false,
                message: `Laporan with ID ${buying_id} does not exist`
            });
        }
        await order_detailModel.destroy({ where: { buying_id } });

        return res.json({
            success: true,
            message: `Laporan with ID ${buying_id} deleted successfully`
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
}

exports.getOrderDetailSummary = async (req, res) => {
    try {
        const { date } = req.body;

    const orderDetails = await order_detailModel.findAll({
    include: [
        {
            model: orderListModel,
            as: 'order_list',
            attributes: ['order_date'],
            where: date ? seqWhere(fn('DATE', col('order_list.order_date')), date) : undefined
        }
    ]
});

        const totalPenjualan = orderDetails.length;
        const muchQuantitySold = orderDetails.reduce((sum, item) => sum + item.quantity, 0);
        const totalRevenue = orderDetails.reduce((sum, item) => sum + (item.quantity * item.price), 0);

        return res.json({
            success: true,
            summary: { totalPenjualan, muchQuantitySold, totalRevenue },
            data: orderDetails,
            message: date
                ? `Order details for ${date} retrieved successfully`
                : "All order details retrieved successfully"
        });

    } catch (error) {
        return res.status(500).json({ success: false, message: error.message });
    }
};
