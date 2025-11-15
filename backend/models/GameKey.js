import mongoose from 'mongoose';

const gameKeySchema = new mongoose.Schema({
  productId: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
  key: { type: String, required: true },
  isSold: { type: Boolean, default: false },
  soldAt: { type: Date },
});

export default mongoose.model('GameKey', gameKeySchema);
