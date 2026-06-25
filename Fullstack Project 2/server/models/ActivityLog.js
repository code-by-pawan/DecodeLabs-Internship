import mongoose from 'mongoose';
import { makeModel } from '../utils/mockMongoose.js';

const activityLogSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  action: {
    type: String,
    required: true
  },
  details: {
    type: String,
    required: true
  },
  ipAddress: {
    type: String
  }
}, {
  timestamps: true
});

const MongoActivityLog = mongoose.model('ActivityLog', activityLogSchema);
const ActivityLog = makeModel('ActivityLog', MongoActivityLog);

export default ActivityLog;
export { MongoActivityLog };
