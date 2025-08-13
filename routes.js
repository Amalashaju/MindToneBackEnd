const express = require('express')


const jwtMiddleware = require('./middleware/jwtMiddleware')

const userController = require('./controllers/userController')
const feedbackController = require('./controllers/feedbackController')

const route = new express.Router()

route.post('/register',userController.registerController)
route.post('/login', userController.loginController);
route.post('/add-feedback',jwtMiddleware,feedbackController.addFeedbackController)

module.exports = route