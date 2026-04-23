const userModel = require('../models').user
const md5 = require('md5')
const Op = require('sequelize').Op

exports.getAllUsers = async (req, res) => {
    let user = await userModel.findAll()
    return res.json({
        succsess: true,
        data: user,
        message: 'All users retrieved successfully'
    })
}

exports.getUserById = async (req, res) => {
    let user_id = Number(req.params.id)
    let user = await userModel.findAll({
        where: {
            user_id: {[Op.substring]: user_id}
        }
    });
    return res.json({
        success: true,
        data: user,
        message: `User with ID ${user_id} retrieved successfully`
    })
}

exports.addUser = async (req, res) => {
    let newUser = {
        id: userModel.length + 1,
        name: req.body.name,
        email: req.body.email,
        password: md5(req.body.password),
        role: req.body.role
    }
    userModel.create(newUser);

    return res.json({
        success: true,
        data: newUser,
        message: 'New user added successfully'
    })
}

exports.updateUser = async (req, res) => {
    let user_id = Number(req.params.id);
    let newUser = {
        id: user_id,
        name: req.body.name,
        email: req.body.email,
        password: md5(req.body.password),
        role: req.body.role
    }
    await userModel.update(newUser, {where: {user_id}})
    return res.json({
        success: true,
        data: newUser,
        message: `User with ID ${user_id} updated successfully`
    })
}

exports.deleteUser = async (req, res) => {
    try {
        const user_id = Number(req.params.id);
        const user = await userModel.findOne({ where: { user_id } });

        if (!user) {
            return res.status(404).json({
                success: false,
                message: `User with ID ${user_id} does not exist`
            });
        }
        await userModel.destroy({ where: { user_id } });

        return res.json({
            success: true,
            message: `User with ID ${user_id} deleted successfully`
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

