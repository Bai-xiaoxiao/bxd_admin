<script lang="ts" setup>
import type { VbenFormProps, VxeGridProps } from '#/adapter/vxe-table';

import { ElMessage, ElButton } from 'element-plus';

import { useVbenVxeGrid } from '#/adapter/vxe-table';
import { useVbenDrawer } from '@vben/common-ui';

import EditDrawer from './components/edit-drawer.vue';
import DetailDrawer from './components/detail-drawer.vue';
import type { RowType } from './types';

const formOptions: VbenFormProps = {
  // 默认展开
  collapsed: false,
  schema: [
    {
      component: 'Input',
      componentProps: {
        placeholder: 'Please enter category',
      },
      defaultValue: '1',
      fieldName: 'category',
      label: 'Category',
    },
    {
      component: 'Input',
      componentProps: {
        placeholder: 'Please enter productName',
      },
      fieldName: 'productName',
      label: 'ProductName',
    },
    {
      component: 'Input',
      componentProps: {
        placeholder: 'Please enter price',
      },
      fieldName: 'price',
      label: 'Price',
    },
    {
      component: 'Select',
      componentProps: {
        allowClear: true,
        options: [
          {
            label: 'Color1',
            value: '1',
          },
          {
            label: 'Color2',
            value: '2',
          },
        ],
        placeholder: '请选择',
      },
      fieldName: 'color',
      label: 'Color',
    },
    {
      component: 'DatePicker',
      fieldName: 'datePicker',
      label: 'Date',
    },
  ],
  // 控制表单是否显示折叠按钮
  showCollapseButton: true,
  submitButtonOptions: {
    content: '查询',
  },
  // 是否在字段值改变时提交表单
  submitOnChange: false,
  // 按下回车时是否提交表单
  submitOnEnter: false,
};

const testGetData = async () => {
  return new Promise<RowType[]>((resolve) => {
    resolve({
      total: 2,
      items: [
        {
          category: '1',
          color: '1',
          id: '1',
          price: '100',
          productName: 'Product1',
          releaseDate: '2023-01-01',
        },
        {
          category: '2',
          color: '2',
          id: '2',
          price: '200',
          productName: 'Product2',
          releaseDate: '2023-01-02',
        }
      ]
    });
  });
}

const gridOptions: VxeGridProps<RowType> = {
  checkboxConfig: {
    highlight: true,
    labelField: 'name',
  },
  columns: [
    { title: '序号', type: 'seq', width: 50 },
    { align: 'left', title: 'Name', type: 'checkbox', width: 100 },
    { field: 'category', title: 'Category' },
    { field: 'color', title: 'Color' },
    { field: 'productName', title: 'Product Name' },
    { field: 'price', title: 'Price' },
    { field: 'releaseDate', formatter: 'formatDateTime', title: 'Date' },
    {field: 'action', fixed: 'right', title: '操作', width: 200, slots: { default: 'action' }}
  ],
  keepSource: true,
  pagerConfig: {},
  proxyConfig: {
    ajax: {
      query: async ({ page }, formValues) => {
        ElMessage({
          message: `Query params: ${JSON.stringify(formValues)}`,
          type: 'success',
        })
        return await testGetData({
          page: page.currentPage,
          pageSize: page.pageSize,
          ...formValues,
        });
      },
    },
  },
  toolbarConfig: {
    // 是否显示搜索表单控制按钮
    // @ts-ignore 正式环境时有完整的类型声明
    search: true,
  },
};

const [Grid] = useVbenVxeGrid({ formOptions, gridOptions });

const [EditDrawerInstance, editDrawerApi] = useVbenDrawer({
  connectedComponent: EditDrawer,
});

const [DetailDrawerInstance, detailDrawerApi] = useVbenDrawer({
  connectedComponent: DetailDrawer,
});

const openEditModal = (row: RowType) => {
  editDrawerApi.setData(row);
  editDrawerApi.open();
};

const openDetailModal = (row: RowType) => {
  detailDrawerApi.setData(row);
  detailDrawerApi.open();
};

const handleSave = (data: RowType) => {
  ElMessage.success(`保存成功: ${data.productName}`);
};
</script>

<template>
  <div class="vp-raw w-full">
    <Grid>
      <template #action="{ row }">
        <el-button type="primary" text size="small" @click="openEditModal(row)">编辑</el-button>
        <el-button type="default" text size="small" @click="openDetailModal(row)">详情</el-button>
      </template>
    </Grid>
    <EditDrawerInstance @save="handleSave" />
    <DetailDrawerInstance />
  </div>
</template>