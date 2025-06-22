import type { FormSchemaGetter } from '#/adapter/form';
import type { VxeGridProps } from '#/adapter/vxe-table';

import { renderDictTag } from '#/utils/render';

export const querySchema: FormSchemaGetter = () => [

  {
    component: 'Input',
    fieldName: 'operIp',
    label: '操作地址',
  },
  {
    component: 'Input',
    fieldName: 'moduleName',
    label: '系统模块',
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
        { label: '新增', value: 1 },
        { label: '修改', value: 2},
        { label: '删除', value: 3},
        { label: '授权', value: 4},
        { label: '导出', value: 5},
        { label: '导入 ', value: 6 },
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
    label: '操作状态',
  },
  {
    component: 'RangePicker',
    fieldName: 'createTime',
    label: '操作日期',
    componentProps: {
      valueFormat: 'YYYY-MM-DD HH:mm:ss',
    },
  },
];

export const columns: VxeGridProps['columns'] = [
  { type: 'checkbox', width: 60 },
  { field: 'nickName', title: '操作人员' },
  { field: 'title', title: '描述' },
  { field: 'moduleName', title: '系统模块' },
  {
    title: '操作类型',
    field: 'businessType',
    slots: {
      default: ({ row }) => {
        if(row.businessType === 0){
              return '其它';
        }else if(row.businessType === 1){
               return '新增';
        }else if(row.businessType === 2){
             return '修改';
        }else if(row.businessType === 3){
            return '删除';
        }else if(row.businessType === 4){
             return '授权';
        }else if(row.businessType === 5){
            return '导出';
        }else if(row.businessType === 6){
            return '导入';
        }else if(row.businessType === 7){
           return '登录';
        }else if(row.businessType === 8){
            return '退出';
        }
        return '';
      },
    },
  },

  { field: 'operIp', title: '操作地址' },
  {
    field: 'status',
    title: '操作状态',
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
  { field: 'createTime', title: '操作日期', sortable: true },
  {
    field: 'action',
    fixed: 'right',
    slots: { default: 'action' },
    title: '操作',
    resizable: false,
    width: 'auto',
  },
];
