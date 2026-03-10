<script lang="ts" setup>
import type { RowType } from '../types';
import { ElDescriptions, ElDescriptionsItem } from 'element-plus';

import { ref } from 'vue';

import { useVbenDrawer } from '@vben/common-ui';

interface Emits {
  (e: 'close'): void;
}

const emit = defineEmits<Emits>();

const rowData = ref<RowType | null>(null);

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
      rowData.value = drawerApi.getData<RowType>();
    }
  },
});

defineExpose({
  open: drawerApi.open,
  close: drawerApi.close,
});
</script>

<template>
  <Drawer class="w-[600px]" title="查看详情">
    <ElDescriptions
      v-if="rowData"
      :column="2"
      border
    >
      <ElDescriptionsItem label="产品名称">
        {{ rowData.productName }}
      </ElDescriptionsItem>
      <ElDescriptionsItem label="分类">
        {{ rowData.category }}
      </ElDescriptionsItem>
      <ElDescriptionsItem label="颜色">
        {{ rowData.color }}
      </ElDescriptionsItem>
      <ElDescriptionsItem label="价格">
        {{ rowData.price }}
      </ElDescriptionsItem>
      <ElDescriptionsItem label="发布日期">
        {{ rowData.releaseDate }}
      </ElDescriptionsItem>
    </ElDescriptions>
  </Drawer>
</template>