import type { VxeGridProps } from '#/adapter/vxe-table';


export const columns: VxeGridProps['columns'] = [
  {
    title: '详情',
    field: 'title'
  },
  {
    title: '变化数据',
    field: 'changeData'
  },
  {
    title: '表名',
    field: 'tableName'
  },
  {
    title: '操作类型',
    field: 'type',
    slots: {
              default: ({ row }) => {
                 if(row.type == 1){
                    return '新增';
                 }else if(row.type == 2){
                    return '修改';
                 }
                 else{
                    return '删除';
                 }
              },
            },
  },

  { field: 'createTime', title: '访问时间'},
];
