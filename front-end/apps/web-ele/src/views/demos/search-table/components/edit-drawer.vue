<script lang="ts" setup>
import type { RowType } from '../types';
import type { VbenFormProps } from '#/adapter/form';

import { useVbenDrawer } from '@vben/common-ui';
import { useVbenForm } from '#/adapter/form';

interface Emits {
  (e: 'save', data?: RowType): void;
  (e: 'close'): void;
}

const emit = defineEmits<Emits>();

// 定义表单schema
const formSchema: VbenFormProps['schema'] = [
  {
    component: 'Input',
    componentProps: {
      placeholder: '请输入产品名称',
    },
    fieldName: 'productName',
    label: '产品名称',
    rules: 'required',
  },
  {
    component: 'Input',
    componentProps: {
      placeholder: '请输入分类',
    },
    fieldName: 'category',
    label: '分类',
  },
  {
    component: 'Input',
    componentProps: {
      placeholder: '请输入颜色',
    },
    fieldName: 'color',
    label: '颜色',
  },
  {
    component: 'Input',
    componentProps: {
      placeholder: '请输入价格',
    },
    fieldName: 'price',
    label: '价格',
  },
  {
    component: 'Input',
    componentProps: {
      placeholder: '请输入发布日期',
    },
    fieldName: 'releaseDate',
    label: '发布日期',
  },
];

// 使用useVbenForm创建表单实例
const [Form, formApi] = useVbenForm({
  schema: formSchema,
  submitOnChange: false,
  showDefaultActions: false,
});

const [Drawer, drawerApi] = useVbenDrawer({
  onOpenChange(isOpen: boolean) {
    if (isOpen) {
      const rowData = drawerApi.getData<RowType>();
      console.log('Row data:', rowData);
      if (rowData) {
        formApi.setValues(rowData);
      }
    }
  },
  onConfirm() {
    formApi.validateAndSubmitForm().then(res => {
      console.log(999, res)
      // validate失败也会进入
      emit('save', res as RowType)
      drawerApi.close()
    })
  },
});
</script>

<template>
  <Drawer class="w-[600px]" title="编辑产品">
   <Form />
  </Drawer>
</template>