const {validationResult, body} = require('express-validator')

exports.validateUser = [
    body('name').notEmpty().withMessage('Name is required'),
    body('email').isEmail().withMessage('Valid email is required'),
    body('password').isLength({min: 5}).withMessage('Password must be at least 5 characters long'),
    body('role').notEmpty().withMessage('Role is required'),

    (request, response, next) => {
        const errors = validationResult(request);
        if (!errors.isEmpty()) {
            let errMessage = errors.array().map(it => it.msg).join(",")
            
            return response.status(422).json({
                success: false,
                message: errMessage
            })
        }
        next();
    }
]