import GameKey from '../models/GameKey.js';
import Order from '../models/Order.js';
import Product from '../models/Product.js';
import nodemailer from 'nodemailer';

const createTransporter = () => {
  const host = process.env.SMTP_HOST;
  const port = Number(process.env.SMTP_PORT) || 587;
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;

  if (!host || !user || !pass) {
    console.warn('SMTP email is not fully configured. Keys will not be emailed.');
    return null;
  }

  return nodemailer.createTransport({
    host,
    port,
    secure: process.env.SMTP_SECURE === 'true',
    auth: { user, pass },
  });
};

export const buyProduct = async (req, res, next) => {
  try {
    const { productId, customerName, customerPhone, customerEmail } = req.body;
    if (!productId || !customerName || !customerPhone || !customerEmail) {
      return res.status(400).json({ message: 'Missing required fields' });
    }

    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    const keyDoc = await GameKey.findOneAndUpdate(
      { productId, isSold: false },
      { $set: { isSold: true, soldAt: new Date() } },
      { new: true }
    );

    if (!keyDoc) {
      return res.status(400).json({ message: 'No keys available for this product' });
    }

    const order = await Order.create({
      productId,
      customerName,
      customerPhone,
      customerEmail,
      soldKey: keyDoc.key,
      totalPrice: product.price,
    });

    try {
      const transporter = createTransporter();
      if (transporter) {
        const from = process.env.EMAIL_FROM || process.env.SMTP_USER;
        await transporter.sendMail({
          from,
          to: customerEmail,
          subject: `คีย์เกมของคุณสำหรับ ${product.name}`,
          text: `ขอบคุณที่สั่งซื้อ ${product.name}\n\nนี่คือคีย์เกมของคุณ:\n${keyDoc.key}\n\nโปรดเก็บรักษาคีย์นี้ไว้ให้ดีและอย่าแชร์ให้ผู้อื่น\n\nขอบคุณที่ใช้บริการ`,
        });
      }
    } catch (emailErr) {
      console.error('Failed to send key email', emailErr);
    }

    res.status(201).json({
      orderId: order._id,
      productName: product.name,
      totalPrice: product.price,
      email: customerEmail,
    });
  } catch (err) {
    next(err);
  }
};

export const getOrders = async (req, res, next) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 }).populate('productId', 'name');
    res.json(orders);
  } catch (err) {
    next(err);
  }
};
