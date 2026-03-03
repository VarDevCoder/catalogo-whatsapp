import * as catalogService from '../services/catalog.service.js';
import { success } from '../utils/apiResponse.js';

export const getBySlug = async (req, res, next) => {
  try {
    const tenant = await catalogService.getBySlug(req.params.slug);
    return success(res, tenant);
  } catch (err) {
    next(err);
  }
};

export const getProducts = async (req, res, next) => {
  try {
    const categories = await catalogService.getProducts(req.params.slug);
    return success(res, categories);
  } catch (err) {
    next(err);
  }
};

export const getProduct = async (req, res, next) => {
  try {
    const product = await catalogService.getProduct(req.params.slug, req.params.id);
    return success(res, product);
  } catch (err) {
    next(err);
  }
};
