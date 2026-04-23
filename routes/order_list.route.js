const express = require('express')
const app = express()
const orderListController = require('../controllers/order_list.controller')
const { authorize } = require('../controllers/auth.controller')
const {IsKasir, IsAdmin} = require('../middlewares/role-validation')

app.use(express.json())

app.get('/', authorize, orderListController.getAllOrders)
app.get('/:id', authorize, orderListController.getOrderById)
app.post('/', orderListController.addOrder)
app.put('/:id', authorize, orderListController.updateOrder)
app.delete('/:id', authorize, orderListController.deleteOrder)

module.exports = app