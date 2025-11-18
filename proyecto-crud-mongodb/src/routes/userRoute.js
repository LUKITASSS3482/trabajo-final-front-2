const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const verifyToken = require('../middleware/verifyToken');

router.post('/register', userController.createUser);
router.get('/', verifyToken, userController.getAllUsers);
router.post('/login', userController.login);

module.exports = router;
