#!/usr/bin/env node
/**
 * Read-only official release verification for the 28 proxy clients.
 * Queries GitHub Releases API for open-source clients and verifies App Store / official links.
 * Never fabricates version strings or uses today's date as release date.
 */
import fs from 'node:fs';
import path from 'node:path';

const repoRoot = process.cwd();
const dataDir = path.join(repoRoot, 'data');
const reportsDir = path.join(repoRoot, 'reports');
fs.mkdirSync(reportsDir, { recursive: true });

const clients = JSON.parse(fs.readFileSync(path.join(dataDir, 'clients.json'), 'utf8'));
const todayStr = new Date().toISOString().slice(0, 10);

async function fetchJsonWithTimeout(url, headers = {}) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 8000);
  try {
    const res = await fetch(url, {
      headers: {
        'User-Agent': 'fanqiangruanjian-release-verifier/1.0',
        Accept: 'application/vnd.github+json',
        ...headers,
      },
      signal: controller.signal,
    });
    if (!res.ok) return { ok: false, status: res.status, data: null };
    const data = await res.json();
    return { ok: true, status: res.status, data };
  } catch (err) {
    return { ok: false, status: 0, error: err.message, data: null };
  } finally {
    clearTimeout(timer);
  }
}

async function headOrGetStatus(url) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 8000);
  try {
    const res = await fetch(url, {
      method: 'GET',
      redirect: 'follow',
      headers: { 'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)' },
      signal: controller.signal,
    });
    return { ok: res.ok, status: res.status, finalUrl: res.url };
  } catch (err) {
    return { ok: false, status: 0, error: err.message };
  } finally {
    clearTimeout(timer);
  }
}

const releaseRecords = [];

for (const client of clients) {
  let releaseVersion = null;
  let releaseDate = null;
  let releaseAssets = [];
  let releaseUrl = client.sourceUrl;
  let maintenanceStatus = '官方页核对';
  let verificationStatus = 'source_checked';
  let checkDetail = '';

  if (client.githubRepo) {
    const repoPath = client.githubRepo.replace(/\.git$/, '').replace(/\/$/, '');
    const apiUrl = `https://api.github.com/repos/${repoPath}/releases/latest`;
    const gh = await fetchJsonWithTimeout(apiUrl);
    if (gh.ok && gh.data && gh.data.tag_name) {
      releaseVersion = gh.data.tag_name;
      releaseDate = gh.data.published_at ? gh.data.published_at.slice(0, 10) : null;
      releaseUrl = gh.data.html_url || `${client.sourceUrl}/releases`;
      releaseAssets = (gh.data.assets || []).slice(0, 8).map((a) => ({
        name: a.name,
        sizeBytes: a.size,
        downloadUrl: a.browser_download_url,
      }));
      maintenanceStatus = '已核验稳定版';
      verificationStatus = 'verified_official_release';
      checkDetail = `GitHub Releases API (${gh.status})`;
    } else {
      // Fallback: check repo metadata or releases list (some projects only publish pre-releases or tags)
      const relList = await fetchJsonWithTimeout(`https://api.github.com/repos/${repoPath}/releases?per_page=1`);
      if (relList.ok && Array.isArray(relList.data) && relList.data.length > 0) {
        const rel = relList.data[0];
        releaseVersion = rel.tag_name;
        releaseDate = rel.published_at ? rel.published_at.slice(0, 10) : null;
        releaseUrl = rel.html_url || client.sourceUrl;
        releaseAssets = (rel.assets || []).slice(0, 8).map((a) => ({
          name: a.name,
          sizeBytes: a.size,
          downloadUrl: a.browser_download_url,
        }));
        maintenanceStatus = rel.prerelease ? '预发布版本' : '已核验稳定版';
        verificationStatus = 'verified_official_release';
        checkDetail = `GitHub Releases List (${relList.status})`;
      } else {
        const repoMeta = await fetchJsonWithTimeout(`https://api.github.com/repos/${repoPath}`);
        if (repoMeta.ok && repoMeta.data) {
          maintenanceStatus = repoMeta.data.archived ? '项目已归档' : '以官方仓库发行页为准';
          verificationStatus = 'official_repo_reachable';
          checkDetail = `GitHub Repo API (${repoMeta.status}), archived=${Boolean(repoMeta.data.archived)}`;
        } else {
          maintenanceStatus = '待核验（API受限或不可达）';
          verificationStatus = 'lookup_limited';
          checkDetail = `GitHub API status ${gh.status}`;
        }
      }
    }
  } else if (client.sourceUrl && client.sourceUrl.startsWith('http')) {
    const check = await headOrGetStatus(client.sourceUrl);
    if (check.ok) {
      verificationStatus = 'official_page_reachable';
      maintenanceStatus = client.officialStore ? '官方商店页可访问（版本随商店地区更新）' : '官网入口可访问';
      checkDetail = `HTTP ${check.status}`;
    } else {
      verificationStatus = 'lookup_limited';
      maintenanceStatus = '官方入口待人工复核';
      checkDetail = `HTTP ${check.status} ${check.error || ''}`.trim();
    }
  }

  // Update client object
  client.releaseVersion = releaseVersion;
  client.releaseDate = releaseDate;
  client.releaseAssets = releaseAssets;
  client.maintenanceStatus = maintenanceStatus;
  client.verificationStatus = verificationStatus;
  client.checkedAt = todayStr;

  releaseRecords.push({
    clientId: client.clientId,
    name: client.name,
    platforms: client.platforms,
    sourceUrl: client.sourceUrl,
    releaseUrl,
    releaseVersion,
    releaseDate,
    assetCount: releaseAssets.length,
    maintenanceStatus,
    verificationStatus,
    checkDetail,
    checkedAt: todayStr,
  });
}

fs.writeFileSync(path.join(dataDir, 'clients.json'), JSON.stringify(clients, null, 2) + '\n', 'utf8');
fs.writeFileSync(path.join(dataDir, 'software-releases.json'), JSON.stringify(releaseRecords, null, 2) + '\n', 'utf8');
fs.writeFileSync(
  path.join(reportsDir, 'official-source-audit.json'),
  JSON.stringify({ auditedAt: todayStr, totalClients: releaseRecords.length, records: releaseRecords }, null, 2) + '\n',
  'utf8',
);

const verifiedCount = releaseRecords.filter((r) => r.releaseVersion !== null).length;
console.log(`Release check complete: ${verifiedCount}/${releaseRecords.length} clients with verified releaseVersion.`);
