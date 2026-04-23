const md5 = require('md5')
const jwt = require('jsonwebtoken')
const Op = require('sequelize').Op
const userModel = require('../models/index').user
const secret = 'mokleters'

exports.authenticate = async (req, res) => {
    let dataLogin = {
        email: req.body.email,
        password: md5(req.body.password)
    }

    let dataUser = await userModel.findOne({where: dataLogin})

    if(dataUser){
        let payload = JSON.stringify(dataUser)
        console.log(payload)

        let token = jwt.sign(payload, secret)

        return res.json({
            success: true,
            logged: true,
            message: 'Authentication successful',
            token: token,
            data: dataUser
        })
    } else {
        return res.json({
            success: false,
            logged: false,
            message: 'Authentication failed! Invalid email or password'
        })
    }
}

exports.authorize = (req, res, next) => {
    const authHeader = req.headers.authorization;
    if (authHeader) {
        const token = authHeader.split(' ')[1];
        let verifiedUser = jwt.verify(token, secret);
        if(!verifiedUser){
            return res.json({
                success: false,
                auth: false,
                message: 'Unauthorized Access'
            })
        }
        req.verifiedUser = verifiedUser
        next()
    } else {
        return res.json({
            success: false,
            auth: false,
            message: 'Unauthorized Access'
        })
    }
}
    