const express = require('express')
const app = express()
const PORT = 8000
const cors = require('cors')

app.use(cors())
app.use(express.json())

const userRoutes = require('./routes/user.route')
const coffeRoutes = require('./routes/coffe.route')
const orderListRoutes = require('./routes/order_list.route')
const orderDetailRoutes = require('./routes/order_detail.route')
const authRoutes = require('./routes/auth.route')

app.use(express.static(__dirname))
app.use('/auth', authRoutes)
app.use('/order_detail', orderDetailRoutes)
app.use('/order_list', orderListRoutes)
app.use('/user', userRoutes)
app.use('/coffe', coffeRoutes)

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`)
})