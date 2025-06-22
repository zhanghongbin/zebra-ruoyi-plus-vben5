<script setup lang="ts">

import type { VxeGridProps } from '#/adapter/vxe-table';
import { useRoute} from 'vue-router';

import { Page } from '@vben/common-ui';

import { useVbenVxeGrid } from '#/adapter/vxe-table';
import {
  auditLogList,
} from '#/api/monitor/auditlog';

import { columns } from './data';

const route = useRoute();
const logId = route.params.logId as string;

const gridOptions: VxeGridProps = {
  checkboxConfig: {
    // 高亮
    highlight: true,
    // 翻页时保留选中状态
    reserve: false,
    // 点击行选中
    // trigger: 'row',
  },
  columns,
  height: 'auto',
  keepSource: true,
  pagerConfig: {},
  proxyConfig: {
    ajax: {
      query: async ({ page }, formValues = {}) => {
        return await auditLogList({
          page: page.currentPage,
          size: page.pageSize,
          logId:logId
        });
      },
    },
  },
  rowConfig: {
    keyField: 'id',
  },
  id: 'system-auditlog-config-index',
};

const [BasicTable, tableApi] = useVbenVxeGrid({
  gridOptions,
});




</script>

<template>
  <Page :auto-content-height="true">
    <BasicTable table-title="审计日志列表">
     
      <template #action="{row}">
      </template>
    </BasicTable>
    <OssConfigDrawer @reload="tableApi.query()" />
  </Page>
</template>
