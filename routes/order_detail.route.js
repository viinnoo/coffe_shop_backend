const express = require('express');
const app = express();
const orderDetailController = require('../controllers/order_detail.controller')
const { authorize } = require('../controllers/auth.controller')
const {IsKasir, IsAdmin} = require('../middlewares/role-validation')
const { validateUser } = require("../middlewares/user-validation")

app.use(express.json())

app.get('/', authorize, orderDetailController.getAllOrderDetails);
app.post('/summary', authorize, IsAdmin, orderDetailController.getOrderDetailSummary);
app.get('/:id', authorize, orderDetailController.getOrderDetailById);
app.post('/', orderDetailController.addOrderDetail);
app.put('/:id', authorize, orderDetailController.updateOrderDetail);
app.delete('/:id', authorize, IsAdmin, orderDetailController.deleteOrderDetail);

module.exports = app;