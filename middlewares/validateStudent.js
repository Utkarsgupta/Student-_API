const mongoose = require('mongoose');

const allowedUpdateFields = ['name', 'age', 'city'];

function validateObjectId(req, res, next) {
  if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
    return res.status(400).json({ error: 'Invalid student ID format' });
  }
  return next();
}

function validateStudentCreation(req, res, next) {
  const { name, age, city } = req.body;
  const errors = [];

  if (!name || typeof name !== 'string' || !name.trim()) {
    errors.push('name is required and must be a non-empty string');
  }

  const parsedAge = Number(age);
  if (age === undefined || age === null || Number.isNaN(parsedAge) || parsedAge < 0) {
    errors.push('age is required and must be a non-negative number');
  }

  if (!city || typeof city !== 'string' || !city.trim()) {
    errors.push('city is required and must be a non-empty string');
  }

  if (errors.length) {
    return res.status(400).json({ error: errors.join('; ') });
  }

  req.body = {
    name: name.trim(),
    age: parsedAge,
    city: city.trim()
  };

  return next();
}

function validateStudentUpdate(req, res, next) {
  const updates = Object.keys(req.body);
  if (!updates.length) {
    return res.status(400).json({ error: 'At least one field is required to update' });
  }

  const invalidFields = updates.filter((field) => !allowedUpdateFields.includes(field));
  if (invalidFields.length) {
    return res.status(400).json({ error: `Invalid update fields: ${invalidFields.join(', ')}` });
  }

  const errors = [];
  const updatedData = {};

  if (req.body.name !== undefined) {
    if (typeof req.body.name !== 'string' || !req.body.name.trim()) {
      errors.push('name must be a non-empty string');
    } else {
      updatedData.name = req.body.name.trim();
    }
  }

  if (req.body.age !== undefined) {
    const parsedAge = Number(req.body.age);
    if (Number.isNaN(parsedAge) || parsedAge < 0) {
      errors.push('age must be a non-negative number');
    } else {
      updatedData.age = parsedAge;
    }
  }

  if (req.body.city !== undefined) {
    if (typeof req.body.city !== 'string' || !req.body.city.trim()) {
      errors.push('city must be a non-empty string');
    } else {
      updatedData.city = req.body.city.trim();
    }
  }

  if (errors.length) {
    return res.status(400).json({ error: errors.join('; ') });
  }

  req.body = updatedData;
  return next();
}

module.exports = {
  validateObjectId,
  validateStudentCreation,
  validateStudentUpdate
};
