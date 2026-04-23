const express = require('express')
const app = express()
const coffeController = require('../controllers/coffe.controller')
const { authorize } = require('../controllers/auth.controller')
const {IsKasir, IsAdmin} = require('../middlewares/role-validation')

app.use(express.json())

app.get('/', coffeController.getAllCoffes)
app.get('/:id', coffeController.getCoffeById)
app.post('/', authorize, IsAdmin, coffeController.addCoffe)
app.put('/:id', authorize, IsAdmin, coffeController.updateCoffe)
app.delete('/:id', authorize, IsAdmin, coffeController.deleteCoffe)

module.exports = app