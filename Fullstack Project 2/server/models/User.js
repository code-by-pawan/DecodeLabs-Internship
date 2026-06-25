import mongoose from 'mongoose';
import { makeModel } from '../utils/mockMongoose.js';

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  email: {
    type: String,
    required: true,
    unique: true,
    trim: true,
    lowercase: true
  },
  password: {
    type: String,
    required: true
  },
  avatar: {
    type: String,
    default: ''
  },
  theme: {
    type: String,
    enum: ['light', 'dark'],
    default: 'dark'
  }
}, {
  timestamps: true
});

const MongoUser = mongoose.model('User', userSchema);
const User = makeModel('User', MongoUser);

export default User;
export { MongoUser };
