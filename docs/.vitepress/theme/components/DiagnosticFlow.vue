<script setup lang="ts">
import { ref, computed } from 'vue';
import DIAGNOSTICS from '../../../../data/diagnostics.json';
import CLIENTS from '../../../../data/clients.json';

const step = ref<1 | 2 | 3>(1);
const selectedIssueId = ref(DIAGNOSTICS.categories[0].id);
const selectedOs = ref('Windows');
const selectedClientId = ref('clash-verge-rev');
const checkedSteps = ref<Record<number, boolean>>({});
const copiedMsg = ref('');

const currentIssue = computed(
  () => DIAGNOSTICS.categories.find((c: any) => c.id === selectedIssueId.value) || DIAGNOSTICS.categories[0],
);

const currentClient = computed(
  () => CLIENTS.find((c: any) => c.clientId === selectedClientId.value) || CLIENTS[0],
);

function nextStep() {
  if (step.value < 3) step.value = (step.value + 1) as 1 | 2 | 3;
}

function prevStep() {
  if (step.value > 1) step.value = (step.value - 1) as 1 | 2 | 3;
}

function resetFlow() {
  step.value = 1;
  checkedSteps.value = {};
  copiedMsg.value = '';
}

async function copyChecklist() {
  const lines = [
    `【翻墙软件故障排查清单】`,
    `故障现象：${currentIssue.value.title}`,
    `操作系统：${selectedOs.value} | 客户端：${currentClient.value.name}`,
    ...currentIssue.value.checks.map((c: string, i: number) => `${i + 1}. ${c}`),
    `恢复方案：${currentIssue.value.recovery}`,
  ];
  try {
    await navigator.clipboard.writeText(lines.join('\n'));
    copiedMsg.value = '已复制检查清单到剪贴板';
  } catch {
    copiedMsg.value = '当前浏览器不支持自动复制，请手动选中清单';
  }
}
</script>

<template>
  <div class="ss-card">
    <div style="display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 8px; margin-bottom: 12px;">
      <h2 style="margin: 0; font-size: 1.18rem; border-top: none; padding-top: 0;">交互式网络软件故障检查流程</h2>
      <span class="ss-badge">第 {{ step }} / 3 步</span>
    </div>

    <div class="ss-notice-box" style="margin-top: 0;">
      说明：以下结果为基于您所选故障现象与平台的排查建议，<strong>并非本机实时扫描检测</strong>；遵循低风险优先原则，不建议盲目关闭系统防火墙或安全保护。
    </div>

    <div v-if="step === 1">
      <p style="font-weight: 700; margin-bottom: 8px;">步骤 1：选择您当前遇到的主要异常现象</p>
      <div class="ss-grid-2">
        <button
          v-for="cat in DIAGNOSTICS.categories"
          :key="cat.id"
          type="button"
          class="ss-card-soft ss-diag-opt"
          :class="{ 'is-selected': selectedIssueId === cat.id }"
          @click="selectedIssueId = cat.id"
        >
          <strong>{{ cat.title }}</strong>
          <div style="font-size: 0.8rem; color: var(--ss-muted); margin-top: 4px;">
            常见系统：{{ cat.affectedOS.join(' / ') }}
          </div>
        </button>
      </div>
      <div style="margin-top: 14px;">
        <button type="button" class="ss-btn ss-btn-primary" @click="nextStep">下一步：确认设备与客户端 →</button>
      </div>
    </div>

    <div v-else-if="step === 2">
      <p style="font-weight: 700; margin-bottom: 8px;">步骤 2：选择您的操作系统与当前使用的客户端</p>
      <div class="ss-grid-2" style="margin-bottom: 14px;">
        <div>
          <label style="font-size: 0.84rem; font-weight: 700;">操作系统</label>
          <select v-model="selectedOs" class="ss-select">
            <option value="Windows">Windows</option>
            <option value="macOS">macOS</option>
            <option value="Android">Android</option>
            <option value="iOS">iOS / iPadOS</option>
            <option value="Linux">Linux</option>
            <option value="OpenWrt">OpenWrt</option>
          </select>
        </div>
        <div>
          <label style="font-size: 0.84rem; font-weight: 700;">代理客户端</label>
          <select v-model="selectedClientId" class="ss-select">
            <option v-for="c in CLIENTS" :key="c.clientId" :value="c.clientId">{{ c.name }}</option>
          </select>
        </div>
      </div>
      <div style="display: flex; gap: 10px; flex-wrap: wrap;">
        <button type="button" class="ss-btn ss-btn-secondary" @click="prevStep">← 返回上一步</button>
        <button type="button" class="ss-btn ss-btn-primary" @click="nextStep">生成低风险排查清单 →</button>
      </div>
    </div>

    <div v-else>
      <div class="ss-answer-box" style="margin-top: 0;">
        <strong>排查对象：</strong>{{ currentIssue.title }}（{{ selectedOs }} × {{ currentClient.name }}）
      </div>

      <p style="font-weight: 700; margin-bottom: 8px;">请逐项勾选核对以下条件：</p>
      <div style="display: grid; gap: 8px; margin-bottom: 14px;">
        <label
          v-for="(chk, idx) in currentIssue.checks"
          :key="idx"
          class="ss-card-soft"
          style="display: flex; align-items: flex-start; gap: 10px; cursor: pointer;"
        >
          <input v-model="checkedSteps[idx]" type="checkbox" style="margin-top: 4px;" />
          <span style="font-size: 0.9rem;">{{ chk }}</span>
        </label>
      </div>

      <div class="ss-card-soft" style="margin-bottom: 14px;">
        <strong>回滚与恢复方案：</strong>{{ currentIssue.recovery }}
      </div>

      <div style="display: flex; flex-wrap: wrap; gap: 10px;">
        <button type="button" class="ss-btn ss-btn-secondary" @click="prevStep">← 返回上一步</button>
        <button type="button" class="ss-btn ss-btn-secondary" @click="resetFlow">重新选择问题</button>
        <button type="button" class="ss-btn ss-btn-primary" @click="copyChecklist">复制检查清单</button>
        <a :href="currentIssue.guideUrl" class="ss-btn ss-btn-official">查看对应详细排查教程</a>
      </div>
      <p v-if="copiedMsg" style="font-size: 0.85rem; color: var(--ss-brand); margin-top: 8px;">{{ copiedMsg }}</p>
    </div>
  </div>
</template>

<style scoped>
.ss-diag-opt {
  text-align: left;
  cursor: pointer;
}
.ss-diag-opt.is-selected {
  border-color: var(--ss-brand);
  background: var(--ss-brand-light);
}
</style>
