'use strict';

const fs = require('fs');
const path = require('path');

const types = require('../data/types.json');
const Category = require('./Category');

const dataFile = path.join(__dirname, '..', 'data', 'products.json');

function readProducts() {
  try {
    const raw = fs.readFileSync(dataFile, 'utf8');
    const products = raw ? JSON.parse(raw) : [];
    return Array.isArray(products) ? products : [];
  } catch (_) {
    return [];
  }
}

function writeProducts(products) {
  fs.writeFileSync(dataFile, JSON.stringify(products, null, 2));
}

function normalizeProduct(fields, existing = {}) {
  const product = {
    ...existing,
    ...fields,
  };

  if (!product.name || product.price === undefined || !product.category || !product.type) {
    throw new Error('Product name, price, category, and type are required.');
  }

  const price = Number(product.price);
  if (!Number.isFinite(price) || price < 0) {
    throw new Error('Product price must be a non-negative number.');
  }

  return {
    ...product,
    name: String(product.name).trim(),
    price,
    image: product.image || '',
    category: String(product.category).trim(),
    type: String(product.type).trim(),
    badge: product.badge || null,
    desc: product.desc || '',
  };
}

class Product {
  static getAll()      { return readProducts(); }
  static getById(id)   { return Product.getAll().find(p => p.id === Number(id)); }
  static getCategories() {
    return Category.getAll();
  }
  static getTypes() {
    return types;
  }

  static add(fields) {
    const products = Product.getAll();
    const nextId = products.reduce((max, p) => Math.max(max, Number(p.id) || 0), 0) + 1;
    const product = normalizeProduct({ ...fields, id: nextId });
    products.push(product);
    writeProducts(products);
    return product;
  }

  static update(id, fields) {
    const products = Product.getAll();
    const idx = products.findIndex(p => p.id === Number(id));
    if (idx === -1) throw new Error('Product not found.');

    products[idx] = normalizeProduct(fields, products[idx]);
    writeProducts(products);
    return products[idx];
  }

  static delete(id) {
    const products = Product.getAll();
    const idx = products.findIndex(p => p.id === Number(id));
    if (idx === -1) throw new Error('Product not found.');

    const [removed] = products.splice(idx, 1);
    writeProducts(products);
    return removed;
  }
}

module.exports = Product;
