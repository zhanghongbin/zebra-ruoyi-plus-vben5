import type { AduitLogResult } from './model';

import type { PageQuery } from '#/api/common';

import { requestClient } from '#/api/request';

export function auditLogList(params?: PageQuery) {
  return requestClient.get<AduitLogResult[]>('/system/auditlog/list', { params });
}

