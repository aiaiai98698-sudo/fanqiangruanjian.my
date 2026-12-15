#!/usr/bin/env node
/**
 * Convert raw evidence images from external directories into WebP display assets under docs/public/evidence/.
 * Keeps originals completely untouched and outputs data/evidence.json with exact dimensions and reviewStatus.
 * Usage:
 *   node scripts/process-evidence-images.mjs --speedtest-dir "<dir>" --gsy-dir "<dir>"
 */
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

function parseArgs(argv) {
  const args = {};
  for (let i = 2; i < argv.length; i++) {
    if (argv[i].startsWith('--') && i + 1 < argv.length) {
      args[argv[i].slice(2)] = argv[i + 1];
      i++;
    }
  }
  return args;
}

const args = parseArgs(process.argv);
const speedtestDir = args['speedtest-dir'] || process.env.SPEEDTEST_DIR;
const gsyDir = args['gsy-dir'] || process.env.GSY_MEDIA_DIR;

if (!speedtestDir || !fs.existsSync(speedtestDir) || !gsyDir || !fs.existsSync(gsyDir)) {
  console.error('Missing --speedtest-dir or --gsy-dir.');
  process.exit(1);
}

const repoRoot = process.cwd();
const outDir = path.join(repoRoot, 'docs/public/evidence');
const dataDir = path.join(repoRoot, 'data');
fs.mkdirSync(outDir, { recursive: true });
fs.mkdirSync(dataDir, { recursive: true });

const manifestPath = path.join(speedtestDir, 'speedtest-manifest.json');
const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));

const brands = JSON.parse(fs.readFileSync(path.join(dataDir, 'brands.json'), 'utf8'));
const brandByName = new Map(brands.map((b) => [b.name, b]));

const evidenceList = [];

async function convertToWebp(srcPath, destFilename) {
  const destPath = path.join(outDir, destFilename);
  const info = await sharp(srcPath).webp({ quality: 82 }).toFile(destPath);
  return {
    webPath: `/evidence/${destFilename}`,
    width: info.width,
    height: info.height,
    sizeBytes: info.size,
  };
}

// 1. Process 16 manifest speedtest PNGs
for (const asset of manifest.assets) {
  const srcPath = path.join(speedtestDir, asset.file);
  if (!fs.existsSync(srcPath)) continue;
  const brand = brandByName.get(asset.brand);
  const slug = brand ? brand.slug : asset.brand.toLowerCase();
  const destFilename = `speedtest-${slug}.webp`;
  const meta = await convertToWebp(srcPath, destFilename);
  const testedDate = asset.testedAt.slice(0, 10);
  const testedTime = asset.testedAt.slice(11, 19);

  evidenceList.push({
    evidenceId: `speedtest-20260811-${slug}`,
    brandName: asset.brand,
    brandSlug: slug,
    testType: 'speedtest',
    batchId: manifest.batchId,
    sourceFile: asset.file,
    ...meta,
    measurementDate: testedDate,
    testedAtDisplay: `${testedDate} ${testedTime} (CST)`,
    measurementTimezone: manifest.measurementTimezone,
    protocolDisplayed: asset.protocolDisplayed,
    toolFamily: asset.toolFamily,
    dateConfidence: asset.dateConfidence,
    reviewNote: asset.reviewNote || null,
    dataStatus: 'measured',
    reviewStatus: 'review-required',
    caption: `测试时间：${testedDate} ${testedTime}（CST）。本图记录当次测试环境下的节点延迟与吞吐结果，仅代表该时间点和测试线路，不代表长期表现或所有用户体验。`,
    alt: `${asset.brand} ${testedDate} 节点测速截图，包含节点地区、协议、延迟和速度结果。`,
    limitations: [
      '单日快照，不同品牌测试时间不同',
      '不构成跨品牌严格可控横向排名',
      '不证明 AI 或流媒体长期解锁能力与长期稳定性',
      ...(asset.reviewNote ? ['图片底部完整日历日期待与原始记录核对（可信云）'] : []),
    ],
  });
}

// 2. Process 3 unlisted speedtest/unlock images in speedtestDir
const extraSpeedtestAssets = [
  {
    file: '微风-节点测速实测.png',
    destFilename: 'speedtest-breezenet.webp',
    brandName: '微风网络',
    brandSlug: 'breezenet',
    testType: 'speedtest',
    measurementDate: '2026-07-19',
    testedAtDisplay: '2026-07-19 18:38:20 (CST)',
    protocolDisplayed: 'VLESS',
    toolFamily: '主端 4.3.3 (696) / 喵速 4.7.0 (A11-32, 珠海联通 9Gbps 32线程)',
    observedNotes: '共测 50/50 节点；香港系列均速约 468–546MB，台湾02 记录 0.00B、日本05 记录 8.00KB（保留原始异常值不删改）。',
  },
  {
    file: '无忧链接.jpg',
    destFilename: 'speedtest-worryfree.webp',
    brandName: '无忧链接',
    brandSlug: 'worryfree',
    testType: 'speedtest',
    measurementDate: '2026-07-18',
    testedAtDisplay: '2026-07-18 21:40:48 (CST)',
    protocolDisplayed: 'VLESS',
    toolFamily: '主端 4.3.3 (696) / 喵速 4.7.0 (A11-32, 珠海联通 9Gbps 32线程)',
    observedNotes: '共测 50/50 节点；香港节点最高 638MB，新加坡 SIN-02 记录 17.59KB 异常低速（如实保留）。',
  },
  {
    file: '无忧链接2.jpg',
    destFilename: 'unlock-worryfree.webp',
    brandName: '无忧链接',
    brandSlug: 'worryfree',
    testType: 'streaming-unlock',
    measurementDate: '2026-07-18',
    testedAtDisplay: '2026-07-18 21:47:23 (CST)',
    protocolDisplayed: 'VLESS',
    toolFamily: '主端 4.3.3 (696) / 喵速 4.7.0 (A11-32, 珠海联通 9Gbps 32线程)',
    observedNotes: '御三家流媒体（YouTube / Netflix / Disney+）50/50 节点快照；其中 HKG-01 在 YouTube 列显示「送中(CN)」。',
  },
];

for (const item of extraSpeedtestAssets) {
  const srcPath = path.join(speedtestDir, item.file);
  if (!fs.existsSync(srcPath)) continue;
  const meta = await convertToWebp(srcPath, item.destFilename);
  evidenceList.push({
    evidenceId: `extra-202607-${item.brandSlug}-${item.testType}`,
    brandName: item.brandName,
    brandSlug: item.brandSlug,
    testType: item.testType,
    batchId: 'speedtest-2026-07-extra',
    sourceFile: item.file,
    ...meta,
    measurementDate: item.measurementDate,
    testedAtDisplay: item.testedAtDisplay,
    measurementTimezone: 'Asia/Shanghai',
    protocolDisplayed: item.protocolDisplayed,
    toolFamily: item.toolFamily,
    dateConfidence: 'visible-in-image',
    reviewNote: item.observedNotes,
    dataStatus: 'measured',
    reviewStatus: 'review-required',
    caption: `测试时间：${item.testedAtDisplay}。${item.observedNotes}`,
    alt: `${item.brandName} ${item.measurementDate} 实测截图，记录节点协议、延迟与流媒体/速度结果。`,
    limitations: [
      '独立历史试验性测试批次（2026-07），未包含在 2026-08-11 标准 16 品牌压缩包内',
      '仅代表当次测试后端与时间窗口结果，不代表长期表现',
    ],
  });
}

// 3. Process 5 Guangsuyun screenshots
const gsyAssets = [
  {
    file: 'photo_2026-08-19_12-13-01.jpg',
    destFilename: 'gsy-telecom-speed-unlock.webp',
    testType: 'speedtest-and-unlock',
    measurementDate: '2026-08-19',
    testedAtDisplay: '2026-08-19（归档批次，图内未印精确时钟）',
    protocolDisplayed: 'Shadowsocks',
    toolFamily: '主端 4.3.3 (697) / 喵速 SC-2.3.1 (A-长沙电信@2Gbps, 6线程)',
    observedNotes: '62/62 节点 Shadowsocks 测试：日本/新加坡/香港专线均值约 30–49MB/s；OpenAI 多数解锁（香港仅APP）；Gemini 仅新加坡及少数欧洲节点解锁，日/港/台/美多为失败。',
  },
  {
    file: 'photo_2026-08-19_12-13-50.jpg',
    destFilename: 'gsy-mobile-speed-unlock.webp',
    testType: 'speedtest-and-unlock',
    measurementDate: '2026-08-19',
    testedAtDisplay: '2026-08-19（归档批次，图内未印精确时钟）',
    protocolDisplayed: 'Shadowsocks',
    toolFamily: '主端 4.3.3 (697) / 喵速 SC-2.3.1 (A-广西移动@2Gbps, 6线程)',
    observedNotes: '62/62 节点 Shadowsocks 测试：新加坡/日本/香港均值多在 33–53MB/s；德国01 记录 43.08KB 异常低速；Disney+ 在台湾节点失败。',
  },
  {
    file: 'photo_2026-08-19_12-13-58.jpg',
    destFilename: 'gsy-unicom-speed-unlock.webp',
    testType: 'speedtest-and-unlock',
    measurementDate: '2026-08-19',
    testedAtDisplay: '2026-08-19（归档批次，图内未印精确时钟）',
    protocolDisplayed: 'Shadowsocks',
    toolFamily: '主端 4.3.3 (697) / 喵速 SC-2.3.1 (A-河北联通@2Gbps, 6线程)',
    observedNotes: '62/62 节点 Shadowsocks 测试：新加坡01 均值 41.85MB/s、台湾01 4.79MB/s；同时记录多条香港专线 HTTPS 延迟 >1200ms 与 TLS RTT 较优的差异。',
  },
  {
    file: 'photo_2026-08-19_12-18-40.jpg',
    destFilename: 'gsy-vless-streaming-unlock.webp',
    testType: 'streaming-and-ai-unlock',
    measurementDate: '2026-08-19',
    testedAtDisplay: '2026-08-19（归档批次，图内未印精确时钟）',
    protocolDisplayed: 'VLESS + AnyTLS',
    toolFamily: '主端 4.3.3 (696) / 喵速 4.7.0 (A14-1 珠海联通 9Gbps 单线程)',
    observedNotes: '70/70 节点流媒体与 AI 解锁快照：Bahamut 多节点解锁；新加坡/台湾部分节点 YouTube 显示「送中(CN)」；OpenAI 在多数 US/JP/SG/TW/HK 节点显示解锁或限定状态，TikTok 存在部分失败。',
  },
  {
    file: 'photo_2026-08-19_12-20-10.jpg',
    destFilename: 'gsy-vless-speed-udp.webp',
    testType: 'speedtest-and-udp',
    measurementDate: '2026-08-19',
    testedAtDisplay: '2026-08-19（归档批次，图内未印精确时钟）',
    protocolDisplayed: 'VLESS',
    toolFamily: '主端 4.3.3 (696) / 喵速 4.7.0 (A14-1 珠海联通 9Gbps 单线程)',
    observedNotes: '70/70 节点单线程测速与 NAT 类型：香港多节点均值 375–424MB/s、美国均值多在 313–370MB/s；美国02 记录 1.60KB 异常；多数节点为 FullCone UDP，个别节点 Unknown / RestrictedCone。',
  },
];

for (const item of gsyAssets) {
  const srcPath = path.join(gsyDir, item.file);
  if (!fs.existsSync(srcPath)) continue;
  const meta = await convertToWebp(srcPath, item.destFilename);
  evidenceList.push({
    evidenceId: `gsy-20260819-${item.destFilename.replace('.webp', '')}`,
    brandName: '光速云',
    brandSlug: 'guangsuyun',
    testType: item.testType,
    batchId: 'guangsuyun-2026-08-19',
    sourceFile: item.file,
    ...meta,
    measurementDate: item.measurementDate,
    testedAtDisplay: item.testedAtDisplay,
    measurementTimezone: 'Asia/Shanghai',
    protocolDisplayed: item.protocolDisplayed,
    toolFamily: item.toolFamily,
    dateConfidence: 'inferred-from-filename',
    reviewNote: item.observedNotes,
    dataStatus: 'measured',
    reviewStatus: 'review-required',
    caption: `归档批次：${item.testedAtDisplay}。${item.observedNotes}`,
    alt: `光速云 ${item.measurementDate} 节点测试与解锁截图（${item.protocolDisplayed}）。`,
    limitations: [
      '日期取自原始文件归档时间戳，截图底部未印精确时分秒',
      '仅反映对应电信/移动/联通后端下的瞬时切片表现，不保证所有地域与晚高峰长期一致',
    ],
  });
}

fs.writeFileSync(path.join(dataDir, 'evidence.json'), JSON.stringify(evidenceList, null, 2) + '\n', 'utf8');
console.log(`Processed ${evidenceList.length} evidence WebP assets into docs/public/evidence/.`);
