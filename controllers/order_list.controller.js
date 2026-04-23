const order_listModel = require('../models').order_list
const order_detailModel = require('../models').order_detail;
const Op = require('sequelize').Op

exports.getAllOrders = async (req, res) => {
    let order = await order_listModel.findAll()
    return res.json({
        success: true,
        data: order,
        message: 'All orders retrieved successfully'
    })
}

exports.getOrderById = async (req, res) => {
    try {
        const order_id = Number(req.params.id);

        const order = await order_listModel.findOne({
            where: { order_id }
        });

        if (!order) {
            return res.status(404).json({
                success: false,
                message: `Order with ID ${order_id} does not exist`
            });
        }

        return res.json({
            success: true,
            data: order,
            message: `Order with ID ${order_id} retrieved successfully`
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

exports.addOrder = async (req, res) => {
    try {
        let newOrder = await order_listModel.create({
            customer_name: req.body.customer_name,
            order_type: req.body.order_type,
            order_date: req.body.order_date
        });

        return res.json({
            success: true,
            data: newOrder,
            message: 'New order added successfully'
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({
            success: false,
            message: 'Failed to add order',
            error: error.message
        });
    }
};

exports.updateOrder = async (req, res) => {
    let order_id = Number(req.params.id);
    let newOrder = {
        order_id: order_id,
        customer_name: req.body.customer_name,
        order_type: req.body.order_type,
        order_date: req.body.order_date
    }
   await order_listModel.update(newOrder, {where: {order_id} })
    return res.json({
        success: true,
        data: newOrder,
        message: `Order with ID ${order_id} updated successfully`
    })
}

exports.deleteOrder = async (req, res) => {
    try {
        const order_id = Number(req.params.id);

        const order = await order_listModel.findOne({ where: { order_id } });
        if (!order) {
            return res.status(404).json({
                success: false,
                message: `Order with ID ${order_id} does not exist`
            });
        }

        await order_detailModel.destroy({ where: { order_id } });
        await order_listModel.destroy({ where: { order_id } });
98988888

        return res.json({
            success: true,
            message: `Order with ID ${order_id} deleted successfully`
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};