exports.midOne = async (req, res, next) => {
    console.log('Simple Middleware 1 executed')
    next()
}