<script setup lang="ts">
import { ref, computed } from 'vue';
import CLIENTS from '../../../../data/clients.json';
import BRANDS from '../../../../data/brands.json';
import COMPATIBILITY from '../../../../data/compatibility.json';

const selectedOs = ref('Windows');
const selectedArch = ref('x64');
const selectedClientId = ref('clash-verge-rev');
const selectedProtocol = ref('VLESS');
const selectedFormat = ref('Clash YAML');
const selectedBrandSlug = ref('guangsuyun');

const client = computed(() => CLIENTS.find((c: any) => c.clientId === selectedClientId.value) || CLIENTS[0]);
const brand = computed(() => BRANDS.find((b: any) => b.slug === selectedBrandSlug.value) || BRANDS[0]);

const layer1Status = computed(() => {
  const c = client.value;
  if (!c.platforms.includes(selectedOs.value)) {
    return { status: '明确不支持', cls: 'ss-badge-warn', detail: `${c.name} 官方资料支持范围（${c.platforms.join('/')}）不含 ${selectedOs.value}。` };
  }
  return { status: '资料支持', cls: 'ss-badge', detail: `${c.name} 官方定位包含 ${selectedOs.value}（注意核对架构 ${selectedArch.value} 与 ${c.minOS}）。` };
});

const layer2Status = computed(() => {
  const c = client.value;
  return { status: '资料支持', cls: 'ss-badge', detail: `${c.name}（GUI）加载内核：${c.core.join(' / ')}。内核决定底层协议解析能力。` };
});

const layer3Status = computed(() => {
  const c = client.value;
  const matched = c.protocols.some((p: string) => p.toLowerCase().includes(selectedProtocol.value.toLowerCase()));
  if (matched) {
    return { status: '资料支持', cls: 'ss-badge', detail: `根据项目文档，${c.name} 对应内核支持 ${selectedProtocol.value} 协议（具体细节以当前版本为准）。` };
  }
  if (c.protocols.some((p: string) => p.includes('依版本'))) {
    return { status: '有条件支持', cls: 'ss-badge-warn', detail: `${c.name} 对 ${selectedProtocol.value} 的支持依赖特定发行版本或内核构建。` };
  }
  return { status: '资料未说明', cls: 'ss-badge-muted', detail: `当前整理资料中未明确列出 ${c.name} 对 ${selectedProtocol.value} 的原生支持，请核对官方发行说明。` };
});

const layer4Status = computed(() => {
  const c = client.value;
  const matched = c.configFormats.some((f: string) => f.toLowerCase().includes(selectedFormat.value.split(' ')[0].toLowerCase()));
  if (matched) {
    return { status: '资料支持', cls: 'ss-badge', detail: `${c.name} 原生或内置支持读取 ${selectedFormat.value} 格式配置。` };
  }
  return { status: '有条件支持', cls: 'ss-badge-warn', detail: `${c.name} 常用格式为 ${c.configFormats.join(' / ')}；若订阅为 ${selectedFormat.value}，需确认服务商是否提供对应订阅链接或本地安全转换。` };
});

const layer5Status = computed(() => {
  const b = brand.value;
  const c = client.value;
  const raw = (b.clientsRaw || '').toLowerCase();
  if (!raw || raw.includes('未提供') || raw.includes('未给出')) {
    return { status: '资料未说明', cls: 'ss-badge-muted', detail: `${b.name} 原始品牌资料未完整写明所有第三方客户端支持列表，购买前需向客服或控制台确认是否兼容 ${c.name}。` };
  }
  if (raw.includes('clash') && c.configFormats.some((f: string) => f.includes('Clash'))) {
    return {
      status: b.slug === 'guangsuyun' ? '资料支持（部分实测待复核）' : '资料支持',
      cls: 'ss-badge',
      detail: `${b.name} 资料明确记载支持 Clash 第三方订阅；但具体是否覆盖全部分组与新协议，仍以套餐实际下发订阅为准。`,
    };
  }
  if (raw.includes('shadowrocket') && c.clientId === 'shadowrocket') {
    return { status: '资料支持', cls: 'ss-badge', detail: `${b.name} 资料记载支持 Shadowrocket 订阅导入。` };
  }
  if (raw.includes('仅') && raw.includes('自研')) {
    return { status: '有条件支持', cls: 'ss-badge-warn', detail: `${b.name} 资料提示可能存在专属客户端或第三方订阅限制（${b.clientsRaw}），请勿默认全部通用客户端兼容。` };
  }
  return { status: '尚未实测', cls: 'ss-badge-muted', detail: `服务商资料记录：${b.clientsRaw}。尚未针对 ${b.name} × ${c.name} 执行本站独立实测。` };
});
</script>

<template>
  <div class="ss-card">
    <h3 style="margin-top: 0;">五层客户端与订阅兼容性查询工具</h3>
    <p style="font-size: 0.88rem; color: var(--ss-muted);">
      根据设备平台、CPU 架构、客户端软件、传输协议、订阅格式与机场品牌分层核对兼容状态，不将协议相似等同于真实可用。
    </p>

    <div class="ss-grid-3" style="margin-bottom: 16px;">
      <div>
        <label style="font-size: 0.82rem; font-weight: 700;">1. 操作系统</label>
        <select v-model="selectedOs" class="ss-select">
          <option value="Windows">Windows</option>
          <option value="macOS">macOS</option>
          <option value="Android">Android</option>
          <option value="iOS">iOS</option>
          <option value="Linux">Linux</option>
          <option value="OpenWrt">OpenWrt</option>
        </select>
      </div>
      <div>
        <label style="font-size: 0.82rem; font-weight: 700;">2. CPU 架构</label>
        <select v-model="selectedArch" class="ss-select">
          <option value="x64">x64 / x86_64</option>
          <option value="ARM64">ARM64 / Apple Silicon / aarch64</option>
        </select>
      </div>
      <div>
        <label style="font-size: 0.82rem; font-weight: 700;">3. 客户端软件</label>
        <select v-model="selectedClientId" class="ss-select">
          <option v-for="c in CLIENTS" :key="c.clientId" :value="c.clientId">{{ c.name }}</option>
        </select>
      </div>
      <div>
        <label style="font-size: 0.82rem; font-weight: 700;">4. 代理协议</label>
        <select v-model="selectedProtocol" class="ss-select">
          <option value="VLESS">VLESS</option>
          <option value="Shadowsocks">Shadowsocks</option>
          <option value="Trojan">Trojan</option>
          <option value="VMess">VMess</option>
          <option value="Hysteria 2">Hysteria 2</option>
        </select>
      </div>
      <div>
        <label style="font-size: 0.82rem; font-weight: 700;">5. 订阅/配置格式</label>
        <select v-model="selectedFormat" class="ss-select">
          <option value="Clash YAML">Clash / Mihomo YAML</option>
          <option value="sing-box JSON">sing-box JSON</option>
          <option value="URI 链接">URI / Base64 订阅</option>
          <option value="Surge Conf">Surge / Stash Conf</option>
        </select>
      </div>
      <div>
        <label style="font-size: 0.82rem; font-weight: 700;">6. 机场品牌档案</label>
        <select v-model="selectedBrandSlug" class="ss-select">
          <option v-for="b in BRANDS" :key="b.slug" :value="b.slug">{{ String(b.rank).padStart(2, '0') }}. {{ b.name }}</option>
        </select>
      </div>
    </div>

    <table>
      <thead>
        <tr>
          <th>兼容层级</th>
          <th>核对结论</th>
          <th>依据与边界说明</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>第一层：设备与系统</td>
          <td><span :class="layer1Status.cls">{{ layer1Status.status }}</span></td>
          <td>{{ layer1Status.detail }}</td>
        </tr>
        <tr>
          <td>第二层：GUI 与内核</td>
          <td><span :class="layer2Status.cls">{{ layer2Status.status }}</span></td>
          <td>{{ layer2Status.detail }}</td>
        </tr>
        <tr>
          <td>第三层：传输协议</td>
          <td><span :class="layer3Status.cls">{{ layer3Status.status }}</span></td>
          <td>{{ layer3Status.detail }}</td>
        </tr>
        <tr>
          <td>第四层：配置与订阅格式</td>
          <td><span :class="layer4Status.cls">{{ layer4Status.status }}</span></td>
          <td>{{ layer4Status.detail }}</td>
        </tr>
        <tr>
          <td>第五层：品牌与套餐权益</td>
          <td><span :class="layer5Status.cls">{{ layer5Status.status }}</span></td>
          <td>{{ layer5Status.detail }}</td>
        </tr>
      </tbody>
    </table>

    <div class="ss-notice-box" style="margin-bottom: 0;">
      提示：客户端免费开源不代表节点服务免费；购买机场套餐也不代表自动包含 App Store 付费软件授权（如 Shadowrocket、Stash、Surge）。
    </div>
  </div>
</template>
