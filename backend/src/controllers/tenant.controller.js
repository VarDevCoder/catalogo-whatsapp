import * as tenantService from '../services/tenant.service.js';
import { success } from '../utils/apiResponse.js';

export const get = async (req, res, next) => {
  try {
    const tenant = await tenantService.get(req.user.tenantId);
    return success(res, tenant);
  } catch (err) {
    next(err);
  }
};

export const update = async (req, res, next) => {
  try {
    const tenant = await tenantService.update(req.user.tenantId, req.body);
    return success(res, tenant);
  } catch (err) {
    next(err);
  }
};
