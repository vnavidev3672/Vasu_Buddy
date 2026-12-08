import mongoose from 'mongoose';

const MessageSchema = new mongoose.Schema({
  sender: { type: String, enum: ['user', 'bot'], required: true },
  text: { type: String, required: true },
  emotion: { type: String, enum: ['joy','sadness','anger','fear','surprise','disgust','neutral'], required: false },
  timestamp: { type: Date, default: Date.now },
});

const ChatSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  messages: [MessageSchema],
}, { timestamps: true });

export const Chat = mongoose.model('Chat', ChatSchema);

