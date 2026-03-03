import * as productService from '../services/product.service.js';
import { success } from '../utils/apiResponse.js';

export const list = async (req, res, next) => {
  try {
    const { page, limit, categoryId, available } = req.query;
    const result = await productService.list(req.user.tenantId, { page, limit, categoryId, available });
    return success(res, result.data, result.meta);
  } catch (err) {
    next(err);
  }
};

export const getById = async (req, res, next) => {
  try {
    const product = await productService.getById(req.user.tenantId, req.params.id);
    return success(res, product);
  } catch (err) {
    next(err);
  }
};

export const create = async (req, res, next) => {
  try {
    const product = await productService.create(req.user.tenantId, req.body);
    return success(res, product, null, 201);
  } catch (err) {
    next(err);
  }
};

export const update = async (req, res, next) => {
  try {
    const product = await productService.update(req.user.tenantId, req.params.id, req.body);
    return success(res, product);
  } catch (err) {
    next(err);
  }
};

export const remove = async (req, res, next) => {
  try {
    await productService.remove(req.user.tenantId, req.params.id);
    return success(res, { message: 'Producto eliminado' });
  } catch (err) {
    next(err);
  }
};
