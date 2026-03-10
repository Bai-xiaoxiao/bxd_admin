<script lang="ts" setup>
import type { VbenFormProps, VxeGridProps } from '#/adapter/vxe-table';

import { ElMessage, ElButton, ElMessageBox } from 'element-plus';

import { useVbenVxeGrid } from '#/adapter/vxe-table';
import { useVbenDrawer } from '@vben/common-ui';

import DetailDrawer from './components/detail-drawer.vue';
import CreateDrawer from './components/create-drawer.vue';
import type { ArticleRowType } from './types';
import { getArticleListApi, deleteArticleApi } from '#/api/core/article';

const formOptions: VbenFormProps = {
  collapsed: false,
  schema: [
    {
      component: 'Input',
      componentProps: {
        placeholder: '请输入文章标题',
      },
      fieldName: 'title',
      label: '文章标题',
    },
  ],
  showCollapseButton: true,
  submitButtonOptions: {
    content: '查询',
  },
  submitOnChange: false,
  submitOnEnter: true,
};

const gridOptions: VxeGridProps<ArticleRowType> = {
  checkboxConfig: {
    highlight: true,
    labelField: 'name',
  },
  columns: [
    { title: '序号', type: 'seq', width: 50 },
    { field: 'title', title: '文章标题' },
    { field: 'createTime', formatter: 'formatDateTime', title: '发布时间' },
    { field: 'action', fixed: 'right', title: '操作', width: 200, slots: { default: 'action' } }
  ],
  keepSource: true,
  pagerConfig: {},
  proxyConfig: {
    ajax: {
      query: async ({ page }, formValues) => {
        const res = await getArticleListApi();
        console.log(res);
        let items = res?.list || [];
        if (formValues.title) {
          items = items.filter(item => item.title.includes(formValues.title));
        }
        return {
          total: items.length,
          items: items.slice((page.currentPage - 1) * page.pageSize, page.currentPage * page.pageSize),
        };
      },
    },
  },
  toolbarConfig: {
    search: true,
  },
};

const [Grid, gridApi] = useVbenVxeGrid({ formOptions, gridOptions });

const [DetailDrawerInstance, detailDrawerApi] = useVbenDrawer({
  connectedComponent: DetailDrawer,
});

const [CreateDrawerInstance, createDrawerApi] = useVbenDrawer({
  connectedComponent: CreateDrawer,
});

const openDetailModal = (row: ArticleRowType) => {
  detailDrawerApi.setData(row);
  detailDrawerApi.open();
};

const openCreateModal = () => {
  createDrawerApi.open();
};

const handleCreateSave = () => {
  gridApi.query();
};

const handleDelete = async (row: ArticleRowType) => {
  try {
    await ElMessageBox.confirm(
      `确定要删除文章 "${row.title}" 吗？`,
      '确认删除',
      {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
      }
    );
    await deleteArticleApi(row.id);
    ElMessage.success('删除成功');
    gridApi.query();
  } catch (error) {
    // 用户取消删除或删除失败
  }
};
</script>

<template>
  <div class="vp-raw w-full">
    <Grid>
      <template #toolbar-tools>
        <el-button type="primary" text size="small" @click="openCreateModal">新增</el-button>
      </template>
      <template #action="{ row }">
        <el-button type="primary" text size="small" @click="openDetailModal(row)">查看</el-button>
        <el-button type="danger" text size="small" @click="handleDelete(row)">删除</el-button>
      </template>
    </Grid>
    <DetailDrawerInstance />
    <CreateDrawerInstance @save="handleCreateSave" />
  </div>
</template>
