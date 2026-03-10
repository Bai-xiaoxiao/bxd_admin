<script lang="ts" setup>
import type { ArticleRowType } from '../types';
import type { VbenFormProps } from '#/adapter/form';

import { useVbenDrawer } from '@vben/common-ui';
import { useVbenForm } from '#/adapter/form';
import { createArticleApi } from '#/api/core/article';
import { ElMessage, ElInput } from 'element-plus';
import { h } from 'vue';

interface Emits {
  (e: 'save', data?: ArticleRowType): void;
  (e: 'close'): void;
}

const emit = defineEmits<Emits>();

const formSchema: VbenFormProps['schema'] = [
  {
    component: 'Input',
    componentProps: {
      placeholder: '请输入文章标题',
    },
    fieldName: 'title',
    label: '文章标题',
    rules: 'required',
  },
  {
    component: h(ElInput, {
      placeholder: '请输入文章内容',
      rows: 10,
      autosize: { minRows: 5 },
      type: 'textarea',
    }),
    componentProps: {
      placeholder: '请输入文章内容',
      rows: 10,
    },
    fieldName: 'content',
    label: '文章内容',
    rules: 'required',
  },
];

const [Form, formApi] = useVbenForm({
  schema: formSchema,
  submitOnChange: false,
  showDefaultActions: false,
});

const [Drawer, drawerApi] = useVbenDrawer({
  onOpenChange(isOpen: boolean) {
    if (!isOpen) {
      formApi.resetForm();
    }
  },
  async onConfirm() {
    const res = await formApi.validateAndSubmitForm();
    if (res) {
      try {
        await createArticleApi({
          title: res.title,
          content: res.content,
        });
        ElMessage.success('创建成功');
        emit('save', res as ArticleRowType);
        drawerApi.close();
      } catch (error) {
        ElMessage.error('创建失败');
      }
    }
  },
});
</script>

<template>
  <Drawer class="w-[600px]" title="新增文章">
    <Form />
  </Drawer>
</template>
