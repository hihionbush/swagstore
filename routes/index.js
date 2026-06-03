'use strict';
const express  = require('express');
const router   = express.Router();
const shopCtrl = require('../controllers/shopController');
const authCtrl = require('../controllers/authController');

// ── Shop ──────────────────────────────────────────────────────
router.get('/',             shopCtrl.showShop);
router.post('/cart/add',    shopCtrl.addToCart);
router.get('/cart',         shopCtrl.showCart);
router.post('/cart/update', shopCtrl.updateCart);
router.post('/cart/remove', shopCtrl.removeFromCart);
router.post('/cart/clear',  shopCtrl.clearCart);

// ── Checkout & Orders (login required) ───────────────────────
router.get ('/checkout', authCtrl.requireLogin, shopCtrl.showCheckout);
router.post('/checkout', authCtrl.requireLogin, shopCtrl.placeOrder);
router.get ('/orders',   authCtrl.requireLogin, shopCtrl.showOrderHistory);

// Staff actions
router.get   ('/staff/products',     authCtrl.requireStaff, shopCtrl.staffListProducts);
router.post  ('/staff/products',     authCtrl.requireStaff, shopCtrl.staffCreateProduct);
router.get   ('/staff/products/:id', authCtrl.requireStaff, shopCtrl.staffGetProduct);
router.post  ('/staff/products/:id', authCtrl.requireStaff, shopCtrl.staffUpdateProduct);
router.patch ('/staff/products/:id', authCtrl.requireStaff, shopCtrl.staffUpdateProduct);
router.delete('/staff/products/:id', authCtrl.requireStaff, shopCtrl.staffDeleteProduct);
router.post  ('/staff/orders',       authCtrl.requireStaff, shopCtrl.staffPlaceOrderForCustomer);

// ── Auth ──────────────────────────────────────────────────────
router.get ('/login',    authCtrl.showLogin);
router.post('/login',    authCtrl.login);
router.get ('/logout',   authCtrl.logout);
router.get ('/register', authCtrl.showRegister);
router.post('/register', authCtrl.register);
router.get ('/profile',  authCtrl.requireLogin, authCtrl.showProfile);

module.exports = router;
