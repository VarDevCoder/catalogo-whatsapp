import * as categoryService from '../services/category.service.js';
import { success } from '../utils/apiResponse.js';

export const list = async (req, res, next) => {
  try {
    const categories = await categoryService.list(req.user.tenantId);
    return success(res, categories);
  } catch (err) {
    next(err);
  }
};

export const getById = async (req, res, next) => {
  try {
    const category = await categoryService.getById(req.user.tenantId, req.params.id);
    return success(res, category);
  } catch (err) {
    next(err);
  }
};

export const create = async (req, res, next) => {
  try {
    const category = await categoryService.create(req.user.tenantId, req.body);
    return success(res, category, null, 201);
  } catch (err) {
    next(err);
  }
};

export const update = async (req, res, next) => {
  try {
    const category = await categoryService.update(req.user.tenantId, req.params.id, req.body);
    return success(res, category);
  } catch (err) {
    next(err);
  }
};

export const remove = async (req, res, next) => {
  try {
    await categoryService.remove(req.user.tenantId, req.params.id);
    return success(res, { message: 'Categoría eliminada' });
  } catch (err) {
    next(err);
  }
};
