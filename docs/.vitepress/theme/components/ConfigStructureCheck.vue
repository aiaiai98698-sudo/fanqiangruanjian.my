<script setup lang="ts">
import { ref, computed } from 'vue';
import { inspectConfigStructureLocally } from '../utils/calculators';

const sampleYaml = `mixed-port: 7890
mode: rule
proxies:
  - name: "示例香港节点"
    type: ss
    server: example.invalid
    port: 443
    cipher: aes-128-gcm
    password: "DEMO_ONLY_DO_NOT_USE_REAL_PASSWORD"
proxy-groups:
  - name: "节点选择"
    type: select
    proxies:
      - "示例香港节点"
rules:
  - MATCH,节点选择`;

const sampleJson = `{
  "inbounds": [{ "type": "tun", "tag": "tun-in" }],
  "outbounds": [{ "type": "direct", "tag": "direct" }],
  "route": { "final": "direct" }
}`;

const rawConfig = ref('');
const result = computed(() => inspectConfigStructureLocally(rawConfig.value));
</script>

<template>
  <div class="ss-card">
    <div style="display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 8px; margin-bottom: 10px;">
      <h3 style="margin: 0;">纯本地配置结构检查器（零上传）</h3>
      <span class="ss-badge ss-badge-dark">仅浏览器本地内存解析</span>
    </div>
    <p style="font-size: 0.88rem; color: var(--ss-muted);">
      用于判断公开示例或脱敏片段属于 Clash YAML、sing-box JSON 还是 URI 列表，并检查缩进与顶层字段问题。<strong>请勿粘贴含有真实订阅 URL、节点密码、UUID 或令牌的私密配置</strong>；本工具不发往任何外部服务器，也不执行真实节点连通性测试。
    </p>

    <div class="ss-filter-row">
      <button type="button" class="ss-chip" @click="rawConfig = sampleYaml">载入脱敏 Clash YAML 示例</button>
      <button type="button" class="ss-chip" @click="rawConfig = sampleJson">载入脱敏 sing-box JSON 示例</button>
      <button type="button" class="ss-chip" @click="rawConfig = ''">清空输入</button>
    </div>

    <textarea
      v-model="rawConfig"
      rows="8"
      class="ss-textarea"
      style="font-family: var(--ss-font-mono); font-size: 0.82rem;"
      placeholder="在此粘贴脱敏后的配置片段（例如 proxies: / outbounds / URI）..."
    />

    <div class="ss-card-soft" style="margin-top: 12px;">
      <div style="display: flex; flex-wrap: wrap; gap: 10px; align-items: center; margin-bottom: 8px;">
        <strong>识别格式：{{ result.detectedFormat }}</strong>
        <span class="ss-badge ss-badge-muted">行数：{{ result.lineCount }}</span>
        <span v-if="result.hasSecretWarning" class="ss-badge ss-badge-warn">
          检测到疑似凭据字段（请确认已脱敏）
        </span>
      </div>
      <ul style="margin: 0; padding-left: 18px; font-size: 0.88rem;">
        <li v-for="(f, i) in result.findings" :key="i" style="margin-bottom: 4px;">
          {{ f.message }}
        </li>
      </ul>
    </div>
  </div>
</template>
