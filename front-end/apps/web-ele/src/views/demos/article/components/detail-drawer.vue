<script lang="ts" setup>
import type { ArticleRowType } from '../types';
import { ElDescriptions, ElDescriptionsItem } from 'element-plus';

import { ref } from 'vue';

import { useVbenDrawer } from '@vben/common-ui';

interface Emits {
  (e: 'close'): void;
}

const emit = defineEmits<Emits>();

const rowData = ref<ArticleRowType | null>(null);

const [Drawer, drawerApi] = useVbenDrawer({
  onCancel() {
    drawerApi.close();
    emit('close');
  },
  onConfirm() {
    drawerApi.close();
    emit('close');
  },
  onOpenChange(isOpen: boolean) {
    if (isOpen) {
      rowData.value = drawerApi.getData<ArticleRowType>();
    }
  },
});

defineExpose({
  open: drawerApi.open,
  close: drawerApi.close,
});
</script>

<template>
  <Drawer class="w-[600px]" title="查看文章详情">
    <ElDescriptions
      v-if="rowData"
      :column="1"
      border
    >
      <ElDescriptionsItem label="文章标题">
        {{ rowData.title }}
      </ElDescriptionsItem>
      <ElDescriptionsItem label="发布时间">
        {{ rowData.createdAt }}
      </ElDescriptionsItem>
      <ElDescriptionsItem label="更新时间">
        {{ rowData.updatedAt }}
      </ElDescriptionsItem>
      <ElDescriptionsItem label="文章内容">
        <div class="whitespace-pre-wrap">{{ rowData.content }}</div>
      </ElDescriptionsItem>
    </ElDescriptions>
  </Drawer>
</template>
