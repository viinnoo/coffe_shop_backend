exports.IsKasir = async (req, res, next) => {
    if (req.verifiedUser.role == "kasir") {
        next()
    } else {
        return res.json({
            success: false,
            message: 'Forbidden Access: Kasir role required'
        })
    }
}

exports.IsAdmin = async (req, res, next) => {
    if (req.verifiedUser.role == "admin") {
        next()
    } else {
        return res.json({
            success: false,
            message: 'Forbidden Access: Admin role required'
        })
    }
}
        