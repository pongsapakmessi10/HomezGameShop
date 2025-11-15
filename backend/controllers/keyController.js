import GameKey from '../models/GameKey.js';

export const addKeys = async (req, res, next) => {
  try {
    const { productId, keys } = req.body;
    if (!productId || !Array.isArray(keys) || keys.length === 0) {
      return res.status(400).json({ message: 'productId and keys[] are required' });
    }

    const docs = keys.map((k) => ({ productId, key: k }));
    const inserted = await GameKey.insertMany(docs);
    res.status(201).json({ count: inserted.length });
  } catch (err) {
    next(err);
  }
};

export const getKeysByProduct = async (req, res, next) => {
  try {
    const { productId } = req.params;
    const keys = await GameKey.find({ productId, isSold: false });
    res.json(keys);
  } catch (err) {
    next(err);
  }
};
