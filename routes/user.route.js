const express = require('express')
const app = express()
const userController = require('../controllers/user.controller')
const {midOne} = require("../middlewares/simple-middleware")
const { validateUser } = require("../middlewares/user-validation")
const { authorize } = require('../controllers/auth.controller')
const {IsKasir, IsAdmin} = require('../middlewares/role-validation')

app.use(express.json())


app.get("/", authorize, userController.getAllUsers)
app.get('/:id', authorize, userController.getUserById)
app.post('/', authorize, userController.addUser)
app.put('/:id',  validateUser, userController.updateUser)
app.delete('/:id', userController.deleteUser)

module.exports = app