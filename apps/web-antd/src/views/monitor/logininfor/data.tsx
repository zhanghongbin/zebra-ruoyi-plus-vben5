import type { VNode } from 'vue';

import type { FormSchemaGetter } from '#/adapter/form';
import type { VxeGridProps } from '#/adapter/vxe-table';

import { renderDictTag } from '#/utils/render';

export const querySchema: FormSchemaGetter = () => [
  {
    component: 'Input',
    fieldName: 'operIp',
    label: '登录地址',
  },
  {
    component: 'Input',
    fieldName: 'nickName',
    label: '操作人员',
  },
   {
    component: 'Select',
    componentProps: {
      options: [
        { label: '登录', value: 7},
        { label: '退出', value: 8 },
        { label: '其它', value: 0 }
    ]
    },
    fieldName: 'businessType',
    label: '操作类型',
  },
  {
    component: 'Select',
     componentProps: {
      options: [
        { label: '成功', value: 0 },
        { label: '失败', value: 1}
    ]
    },
    fieldName: 'status',
    label: '状态',
  },
  {
    component: 'RangePicker',
    fieldName: 'createTime',
    label: '时间',
  },
];

export const columns: VxeGridProps['columns'] = [
  { type: 'checkbox', width: 60 },
  {
    title: '操作人员',
    field: 'nickName',
  },
  {
    title: '描述',
    field: 'title',
  },
  { field: 'operIp', title: '地址' },
  
  {
    title: '状态',
    field: 'status',
    slots: {
          default: ({ row }) => {
           // return renderDict(row.status, DictEnum.SYS_COMMON_STATUS);
             if(row.status == 0){
             return renderDictTag(0,[{dictValue:'0',dictLabel:'成功',createBy:'',createTime:'',cssClass:'',
              default:true,dictCode:0,dictSort:0,dictType:'',isDefault:'',listClass:'primary',remark:'',status:'0'
             }]);
             }else{
    return renderDictTag(1,[{dictValue:'1',dictLabel:'失败',createBy:'',createTime:'',cssClass:'',
              default:true,dictCode:0,dictSort:0,dictType:'',isDefault:'',listClass:'danger',remark:'',status:'0'
             }]);
             }
          },
        },
  },
  
  { field: 'createTime', title: '访问时间', sortable: true },
  {
    field: 'action',
    fixed: 'right',
    slots: { default: 'action' },
    title: '操作',
    width: 150,
  },
];
