<script setup lang="ts">
import { ref, computed } from 'vue';
import CLIENTS from '../../../../data/clients.json';
import { formatDateYmd } from '../utils/siteData';

const leftId = ref('clash-verge-rev');
const rightId = ref('v2rayn');

const left = computed(() => CLIENTS.find((c: any) => c.clientId === leftId.value) || CLIENTS[0]);
const right = computed(() => CLIENTS.find((c: any) => c.clientId === rightId.value) || CLIENTS[1]);
</script>

<template>
  <div class="ss-card">
    <h3 style="margin-top: 0;">代理客户端横向参数对照</h3>
    <div class="ss-grid-2" style="margin-bottom: 14px;">
      <div>
        <label style="font-size: 0.85rem; font-weight: 700;">选择软件 A</label>
        <select v-model="leftId" class="ss-select">
          <option v-for="c in CLIENTS" :key="c.clientId" :value="c.clientId">{{ c.name }}</option>
        </select>
      </div>
      <div>
        <label style="font-size: 0.85rem; font-weight: 700;">选择软件 B</label>
        <select v-model="rightId" class="ss-select">
          <option v-for="c in CLIENTS" :key="c.clientId" :value="c.clientId">{{ c.name }}</option>
        </select>
      </div>
    </div>

    <table>
      <thead>
        <tr>
          <th>对比维度</th>
          <th>{{ left.name }}</th>
          <th>{{ right.name }}</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>分类定位</td>
          <td>{{ left.category }}</td>
          <td>{{ right.category }}</td>
        </tr>
        <tr>
          <td>支持平台</td>
          <td>{{ left.platforms.join(' / ') }}</td>
          <td>{{ right.platforms.join(' / ') }}</td>
        </tr>
        <tr>
          <td>CPU 架构</td>
          <td>{{ left.architecture.join(' · ') }}</td>
          <td>{{ right.architecture.join(' · ') }}</td>
        </tr>
        <tr>
          <td>底层内核</td>
          <td>{{ left.core.join(' / ') }}</td>
          <td>{{ right.core.join(' / ') }}</td>
        </tr>
        <tr>
          <td>支持协议（资料）</td>
          <td>{{ left.protocols.join('、') }}</td>
          <td>{{ right.protocols.join('、') }}</td>
        </tr>
        <tr>
          <td>配置 / 订阅格式</td>
          <td>{{ left.configFormats.join(' / ') }}</td>
          <td>{{ right.configFormats.join(' / ') }}</td>
        </tr>
        <tr>
          <td>许可与收费</td>
          <td>{{ left.license }}（{{ left.pricing }}）</td>
          <td>{{ right.license }}（{{ right.pricing }}）</td>
        </tr>
        <tr>
          <td>核验版本号</td>
          <td>{{ left.releaseVersion || '以官方商店/发行页为准' }}（{{ formatDateYmd(left.checkedAt) }}）</td>
          <td>{{ right.releaseVersion || '以官方商店/发行页为准' }}（{{ formatDateYmd(right.checkedAt) }}）</td>
        </tr>
      </tbody>
    </table>
    <p class="ss-disclosure">注：本对比基于官方公开资料整理，不构成自动“最佳推荐”，选型请结合您的系统平台与服务商提供的订阅格式。</p>
  </div>
</template>
