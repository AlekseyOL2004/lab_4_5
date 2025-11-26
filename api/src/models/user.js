const mongoose = require('mongoose');
const validator = require('validator');

const userSchema = new mongoose.Schema({
  firstName: {
    type: String,
    required: [true, 'First name '],
  },
  lastName: {
    type: String,
    required: [true, 'Last name is '],
  },
  email: {
    type: String,
    required: [true, 'Email is'],
    validate: {
      validator(value) {
        return validator.isEmail(value);
      },
      message: 'Email is not correct23423  sdfsdf',
    },
  },
});

const User = mongoose.model('User', userSchema);

module.exports = User;
