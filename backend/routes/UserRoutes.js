const router = require('express').Router()
const UserController = require('../controllers/UserController')
const rateLimiter = require('../middleware/loginLimiter')

const checkToken = require('../middleware/checkToken')


router.post('/register', rateLimiter, UserController.register)
router.post('/login', rateLimiter, UserController.login)
router.post('/resetpassword', checkToken, UserController.resetPassword)


module.exports = router