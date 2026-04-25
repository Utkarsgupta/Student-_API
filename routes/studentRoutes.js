const express = require('express');
const router = express.Router();
const controller = require('../controllers/studentController');
const {
  validateObjectId,
  validateStudentCreation,
  validateStudentUpdate
} = require('../middlewares/validateStudent');
router.use((req, res, next) => {
  console.log('Student route hit:', req.method, req.url);
  next();
});
router.post('/', validateStudentCreation, controller.createStudent);
router.get('/', controller.getAllStudents);
router.get('/:id', validateObjectId, controller.getStudentById);
router.put('/:id', validateObjectId, validateStudentUpdate, controller.updateStudentById);
router.delete('/:id', validateObjectId, controller.deleteStudentById);

module.exports = router;
