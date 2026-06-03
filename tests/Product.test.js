'use strict';

const fs = require('fs');
const path = require('path');
const Product = require('../models/Product');

const dataFile = path.join(__dirname, '..', 'data', 'products.json');
const backup = path.join(__dirname, '..', 'data', 'products.json.bak');

const productSample = {
  name: 'Staff Test Mug',
  price: 12.5,
  image: '/images/mug.svg',
  category: 'Accessories',
  type: 'Mug',
  badge: 'New',
  desc: 'A test product.',
};

beforeAll(() => {
  if (fs.existsSync(dataFile)) fs.copyFileSync(dataFile, backup);
});

afterAll(() => {
  if (fs.existsSync(backup)) { fs.copyFileSync(backup, dataFile); fs.unlinkSync(backup); }
});

beforeEach(() => {
  if (fs.existsSync(backup)) fs.copyFileSync(backup, dataFile);
});

afterEach(() => {
  if (fs.existsSync(backup)) fs.copyFileSync(backup, dataFile);
});

describe('Product model', () => {
  test('getAll returns all products', () => {
    const products = Product.getAll();
    expect(products).toBeInstanceOf(Array);
    expect(products.length).toBeGreaterThanOrEqual(6);
  });

  test('getById returns the correct product', () => {
    const product = Product.getById(1);
    expect(product).toBeDefined();
    expect(product.id).toBe(1);
    expect(product.name).toContain('Sauce Labs Backpack');
  });

  test('getById returns undefined for missing product', () => {
    expect(Product.getById(999)).toBeUndefined();
  });

  test('getCategories returns unique categories', () => {
    const categories = Product.getCategories();
    expect(Array.isArray(categories)).toBe(true);
    expect(new Set(categories).size).toBe(categories.length);
    expect(categories).toEqual(expect.arrayContaining(['Accessories', 'Apparel', 'Outdoor']));
  });

  test('getTypes returns unique types from JSON', () => {
    const types = Product.getTypes();
    expect(Array.isArray(types)).toBe(true);
    expect(new Set(types).size).toBe(types.length);
    expect(types).toEqual(expect.arrayContaining(['Backpack', 'T-Shirt', 'Onesie']));
  });

  test('add creates and persists a product', () => {
    const created = Product.add(productSample);

    expect(created.id).toBeDefined();
    expect(created).toMatchObject(productSample);
    expect(Product.getById(created.id)).toMatchObject(productSample);
  });

  test('update changes a product', () => {
    const created = Product.add(productSample);
    const updated = Product.update(created.id, { price: 15, badge: 'Sale' });

    expect(updated.price).toBe(15);
    expect(updated.badge).toBe('Sale');
  });

  test('delete removes a product', () => {
    const created = Product.add(productSample);
    const removed = Product.delete(created.id);

    expect(removed.id).toBe(created.id);
    expect(Product.getById(created.id)).toBeUndefined();
  });

  test('validates product payloads', () => {
    expect(() => Product.add({ ...productSample, name: '' })).toThrow('Product name');
    expect(() => Product.add({ ...productSample, price: -1 })).toThrow('Product price');
    expect(() => Product.update(99999, productSample)).toThrow('Product not found.');
  });
});
