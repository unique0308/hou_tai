<script setup>
import { computed, reactive, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import { Grid2X2, Plus, Sparkles } from 'lucide-vue-next'

const route = useRoute()
const currentPage = computed(() => route.params.id || 'app-list')
const isTypePage = computed(() => currentPage.value === 'product-type')
const isSdkPage = computed(() => currentPage.value === 'sdk-config')
const isJsonFilePage = computed(() => currentPage.value === 'json-file')
const isAppPage = computed(() => currentPage.value === 'app-list' || currentPage.value === 'mini-game')
const isAdStrategyPage = computed(() => currentPage.value === 'ad-strategy')
const isAdTemplatePage = computed(() => currentPage.value === 'ad-strategy-template')

const productTypeRows = ref([
  { id: 9, type: '模拟', remark: '', count: 5, status: '启用', updatedAt: '2026-04-07 09:38:10' },
  { id: 8, type: '合集', remark: '', count: 7, status: '启用', updatedAt: '2026-01-28 06:59:36' },
  { id: 7, type: '塔防', remark: '', count: 13, status: '启用', updatedAt: '2026-01-28 06:59:31' },
  { id: 6, type: '益智', remark: '', count: 150, status: '启用', updatedAt: '2026-01-28 06:59:25' },
  { id: 5, type: '逆袭', remark: '', count: 25, status: '启用', updatedAt: '2026-01-28 06:59:08' },
  { id: 4, type: '难度', remark: '', count: 126, status: '启用', updatedAt: '2026-01-28 06:59:02' },
  { id: 3, type: '消除', remark: '', count: 0, status: '启用', updatedAt: '2026-01-28 06:58:53' },
  { id: 2, type: '找茬', remark: '', count: 96, status: '启用', updatedAt: '2026-01-28 02:38:51' },
  { id: 1, type: '其他', remark: '', count: 6, status: '启用', updatedAt: '2026-01-27 07:58:59' },
])

const apps = ref([
  { id: 'G10081', name: 'Coin Merge', type: '模拟', group: '休闲组', series: '海外A', platform: 'APP', packageName: 'com.wonder.coinmerge', owner: '汉娜', configStatus: '未配置', status: '启用', updatedAt: '2026-05-08 07:32:10' },
  { id: 'G10082', name: 'Puzzle Hero', type: '益智', group: '益智组', series: '海外B', platform: '微信小游戏', packageName: 'wx.puzzle.hero', owner: '花海', configStatus: '已配置', status: '启用', updatedAt: '2026-05-08 07:19:42' },
  { id: 'G10083', name: 'Tower Clash', type: '塔防', group: '中重度', series: '海外A', platform: 'APP', packageName: 'com.wonder.towerclash', owner: '汉娜', configStatus: '未配置', status: '启用', updatedAt: '2026-04-20 03:14:18' },
  { id: 'G10084', name: 'Magic Blast', type: '消除', group: '休闲组', series: '海外C', platform: '微信小游戏', packageName: 'wx.magic.blast', owner: '露娜', configStatus: '已配置', status: '停用', updatedAt: '2026-04-13 02:18:55' },
])

const sdkTemplates = ref([
  { id: 'TPL-001', name: 'SDK JSON配置', scene: '通用接入', status: '启用', updater: '空生', updatedAt: '2026-05-08 10:20:12', params: [
    { section: '基础配置', label: 'sdk配置版本号', name: 'sdk_config_version', type: 'number', required: true, readonly: true, defaultValue: 20000, help: '这个配置运营不需要改动，sdk预留字段，用于校验sdk配置' },
    { section: '基础配置', label: 'SDK签名验证密钥', name: 'sdk_signature_keys', type: 'array', required: false, max: 2, help: '1.应用签名密钥证书的SHA-1证书指纹；2.上传密钥证书的SHA-1证书指纹 线上生成指南：https://yongwangkeji.yuque.com/yh2zc9/oi2h63/omt7f87ghyadyd9a ；3.SDK签名跟线上不一致会有严重后果，直接崩溃，需要特别注意！' },
    { section: 'facebook游戏参数设置', label: 'facebook应用ID', name: 'facebook_app_id', type: 'text', required: false, defaultValue: 'fb', help: '拼接规则：fb+应用编号（例如fb1353559471979398）' },
    { section: 'facebook游戏参数设置', label: 'facebook login protocal scheme', name: 'facebook_login_scheme', type: 'text', required: false, defaultValue: 'fb', help: '拼接规则：fb+应用编号（例如fb1353559471979398）' },
    { section: 'facebook游戏参数设置', label: 'facebook client token', name: 'facebook_client_token', type: 'text', required: false, help: '直接填写facebook客户端口令', placeholder: '请输入facebook客户端口令' },
    { section: 'IronSource参数配置', label: 'IronSource参数配置', name: 'ironsource_app_key', type: 'text', required: false, placeholder: '请输入Ironsource AppKey' },
    { section: 'IronSource参数配置', label: '本地默认广告聚合类型', name: 'local_mediation_type', type: 'select', required: false, options: 'IS,MAX,ADMOB', defaultValue: 'IS' },
    { section: 'IronSource参数配置', label: 'admob应用ID', name: 'admob_app_id', type: 'text', required: false, help: 'SDK无实际逻辑运用，提供给研发使用，方便其获取', placeholder: '请输入admob应用ID' },
    { section: 'IronSource参数配置', label: 'IS banner聚合广告位', name: 'is_banner_ad_unit_ids', type: 'array', required: false, max: 2, help: '双广告位竞价，建议配两个广告ID' },
    { section: 'IronSource参数配置', label: 'IS 插屏聚合广告位', name: 'is_interstitial_ad_unit_ids', type: 'array', required: false, max: 2, help: '双广告位竞价，建议配两个广告ID' },
    { section: 'IronSource参数配置', label: 'IS 激励聚合广告位', name: 'is_reward_ad_unit_ids', type: 'array', required: false, max: 2, help: '双广告位竞价，建议配两个广告ID' },
    { section: 'IronSource参数配置', label: 'IS 原生聚合广告位', name: 'is_native_ad_unit_ids', type: 'array', required: false, max: 2, help: '双广告位竞价，建议配两个广告ID' },
    { section: '游戏接口参数配置', label: 'BMS参数配置', name: 'bms_unique_id', type: 'text', required: false, help: 'BMS后台-产品管理-启动配置-唯一标识', placeholder: '请输入BMS唯一标识' },
    { section: '游戏接口参数配置', label: '勇往数据管理后台应用参数配置', name: 'yw_admin_app_id', type: 'text', required: false, help: '勇往数据管理后台-海外聚合管理-游戏列表-应用id(ywxxxxxxxxxx)', placeholder: '请输入勇往数据管理后台应用id' },
    { section: '数数SDK平台设置', label: '您的项目的 APPID', name: 'ta_app_id', type: 'text', required: false, help: '可通过在 TE 项目管理页面获取', placeholder: '请输入数数SDK APPID' },
    { section: '数数SDK平台设置', label: '数据上传的 URL', name: 'ta_upload_url', type: 'text', required: false, defaultValue: 'http://39.108.62.198', help: '如果您对接的是云服务，请在项目管理->接入配置中查看上报地址。 如果您使用私有化部署版本,您可以自定义数据采集地址。' },
    { section: 'Adjust归因平台参数设置', label: 'Adjust应用token', name: 'adjust_app_token', type: 'text', required: false, placeholder: '请输入adjust应用token' },
    { section: '内购相关配置', label: '是否开启内购服务', name: 'iap_enabled', type: 'boolean', required: false, defaultValue: false, help: '客户端要是没有内购相关的内容，则关闭，关闭之后不会初始化内购相关服务', offText: '内购已关闭', onText: '内购已开启' },
    { section: '内购相关配置', label: '消耗型商品ID集合', name: 'consumable_goods_ids', type: 'array', required: false },
    { section: '内购相关配置', label: '一次性商品ID集合', name: 'one_time_goods_ids', type: 'array', required: false },
    { section: '内购相关配置', label: '订阅商品ID集合', name: 'subscription_goods_ids', type: 'array', required: false },
    { section: '内购相关配置', label: '内购收入回传至Adjust的事件token', name: 'iap_adjust_event_token', type: 'text', required: false, help: '这个是用于内购收入数据回传，如果不配，内购数据会缺失' },
  ] },
])
const configRecords = ref([
  { id: 'R-1001', action: '更新模板', name: '默认广告策略模板', operator: '空生', time: '2026-05-08 10:20:12' },
  { id: 'R-1000', action: '新建模板', name: '小游戏轻量模板', operator: '汉娜', time: '2026-05-07 19:04:31' },
])
const exportRecords = ref([
  { id: 'J-24050801', game: 'Puzzle Hero', productId: 'G10082', version: 'TPL-001', status: '已校验', exporter: '空生', time: '2026-05-08 14:21:08', file: 'Puzzle Hero_TPL-001.json', json: JSON.stringify({ productId: 'G10082', productName: 'Puzzle Hero', sdkTemplate: 'TPL-001', params: { app_name: 'Puzzle Hero', package_name: 'wx.puzzle.hero', local_mediation_type: 'IS', banner_ad_unit_ids: ['banner_001', 'banner_002'] } }, null, 2) },
  { id: 'J-24050712', game: 'Coin Merge', productId: 'G10081', version: 'TPL-001', status: '待复查', exporter: '汉娜', time: '2026-05-07 18:06:31', file: 'Coin Merge_TPL-001.json', json: JSON.stringify({ productId: 'G10081', productName: 'Coin Merge', sdkTemplate: 'TPL-001', params: { app_name: 'Coin Merge', package_name: 'com.wonder.coinmerge', local_mediation_type: 'MAX', interstitial_ad_unit_ids: ['inter_001'] } }, null, 2) },
  { id: 'J-24050609', game: 'Magic Blast', productId: 'G10084', version: 'manual_check', status: '已归档', exporter: '露娜', time: '2026-05-06 09:33:49', file: 'Magic Blast_manual_check.json', json: JSON.stringify({ productId: 'G10084', productName: 'Magic Blast', status: '停用' }, null, 2) },
])
const adTemplates = ref([
  {
    id: 'ADTPL-001',
    scene: '插屏场景-关卡胜利',
    sceneKey: 'SCENE_INTER_LEVEL_WIN',
    status: '启用',
    fields: [
      { label: '广告等待时长(秒)', key: 'wait_seconds', type: 'number' },
      { label: '每日展示上限(次)', key: 'daily_cap', type: 'number' },
      { label: '当前关卡', key: 'current_level', type: 'number' },
      { label: '关卡展示间隔(关)', key: 'level_interval', type: 'number' },
      { label: '广告展示间隔(秒)', key: 'cooldown_seconds', type: 'number' },
      { label: '广告展示间隔（次）', key: 'show_interval_count', type: 'number' },
    ],
  },
  {
    id: 'ADTPL-002',
    scene: '开屏场景-热启动',
    sceneKey: 'SCENE_SPLASH_HOT',
    status: '启用',
    fields: [
      { label: '开屏等待时长(秒)', key: 'splash_wait_seconds', type: 'number' },
      { label: '每日展示上限(次)', key: 'daily_cap', type: 'number' },
      { label: '冷却时长(秒)', key: 'cooldown_seconds', type: 'number' },
    ],
  },
])
const adStrategies = ref([
  { id: 'ADS-001', game: 'Coin Merge', country: 'Australia,+251', userType: '全用户', version: '1.3.0,0.0.1', scene: '插屏场景-关卡胜利', splitEnabled: true, split: 100, enabled: true, currentLevel: 3, admobFirst: false, waitSeconds: 3, dailyCap: 1000, updatedAt: '2026-05-08 12:10:00' },
])

const appQuery = reactive({ keyword: '', packageName: '', platform: '', group: '', type: '', series: '', owner: '', configStatus: '', status: '' })
const typeQuery = reactive({ type: '', status: '' })
const sdkQuery = reactive({ keyword: '', platform: '', env: '', status: '' })
const adQuery = reactive({ game: '', country: [], version: [], userType: '全用户', splitEnabled: false, sceneKey: '' })
const page = ref(1)
const pageSize = ref(20)
const appDialogVisible = ref(false)
const typeDialogVisible = ref(false)
const sdkDialogVisible = ref(false)
const jsonDialogVisible = ref(false)
const sdkJsonImportVisible = ref(false)
const appDialogTab = ref('base')
const appDialogMode = ref('add')
const productConfigVisible = ref(false)
const sdkActiveTab = ref('base')
const sdkTableTab = ref('list')
const editingAppId = ref(null)
const editingTypeId = ref(null)
const editingTemplateId = ref(null)
const selectedJson = ref('')
const sdkImportJsonText = ref('{\n  "app_name": "",\n  "package_name": "",\n  "local_mediation_type": "IS",\n  "banner_ad_unit_ids": []\n}')
const selectedTemplateId = ref('TPL-001')
const productSdkValues = reactive({})
const configProduct = ref(null)
const selectedAdTemplateId = ref('ADTPL-001')
const adFieldValues = reactive({})
const adTemplateDialogVisible = ref(false)
const adStrategyDialogVisible = ref(false)
const editingAdTemplateId = ref(null)
const adTemplateForm = reactive({ id: '', scene: '', sceneKey: '', status: '启用' })
const adTemplateFields = ref([])
const adStrategyRows = ref([])

const appForm = reactive({
  name: '',
  id: '',
  type: '模拟',
  group: '休闲组',
  series: '海外A',
  platform: 'APP',
  packageName: '',
  owner: '',
  appId: '',
  appKey: '',
  appSecret: '',
  status: '启用',
  remark: '',
})
const typeForm = reactive({ type: '', remark: '', count: 0, status: '启用' })
const sdkForm = reactive({ id: '', name: '', scene: '', status: '启用' })
const sdkDefinitions = ref([
  { label: 'SDK应用版本号', name: 'sdk_app_version', type: 'number', required: true, options: '' },
  { label: 'app名称方便研发定位安装包', name: 'app_name', type: 'text', required: true, options: '' },
  { label: 'app包名方便研发定位安装包', name: 'package_name', type: 'text', required: true, options: '' },
])

const filteredApps = computed(() =>
  apps.value.filter((row) => {
    const kw = appQuery.keyword.toLowerCase()
    return (!kw || row.name.toLowerCase().includes(kw) || row.id.toLowerCase().includes(kw)) &&
      (!appQuery.packageName || row.packageName.includes(appQuery.packageName)) &&
      (!appQuery.platform || row.platform === appQuery.platform) &&
      (!appQuery.group || row.group === appQuery.group) &&
      (!appQuery.type || row.type === appQuery.type) &&
      (!appQuery.series || row.series === appQuery.series) &&
      (!appQuery.owner || row.owner === appQuery.owner) &&
      (!appQuery.configStatus || row.configStatus === appQuery.configStatus) &&
      (!appQuery.status || row.status === appQuery.status)
  }),
)
const filteredTypes = computed(() => productTypeRows.value.filter((row) => (!typeQuery.type || row.type.includes(typeQuery.type)) && (!typeQuery.status || row.status === typeQuery.status)))
const filteredSdkConfigs = computed(() => sdkTemplates.value.filter((row) => (!sdkQuery.keyword || row.name.includes(sdkQuery.keyword) || row.id.includes(sdkQuery.keyword)) && (!sdkQuery.status || row.status === sdkQuery.status)))
const selectedTemplate = computed(() => sdkTemplates.value.find((item) => item.id === selectedTemplateId.value) || sdkTemplates.value[0])
const sdkConfigSections = computed(() => {
  const groups = []
  selectedTemplate.value?.params.forEach((item) => {
    const title = item.section || '基础配置'
    let group = groups.find((entry) => entry.title === title)
    if (!group) {
      group = { title, items: [] }
      groups.push(group)
    }
    group.items.push(item)
  })
  return groups
})
const selectedAdTemplate = computed(() => adTemplates.value.find((item) => item.id === selectedAdTemplateId.value) || adTemplates.value[0])
const adStrategyJson = computed(() => {
  const strategies = adStrategyRows.value.map((row) => {
    const fields = {}
    selectedAdTemplate.value?.fields.forEach((field) => {
      fields[field.key] = formatAdFieldValue(field, row[field.key])
    })
    return { split: Number(row.split || 0), enabled: Boolean(row.enabled), fields }
  })
  return JSON.stringify({ game: adQuery.game, countries: adQuery.country, versions: adQuery.version, userType: adQuery.userType, splitEnabled: adQuery.splitEnabled, scene: selectedAdTemplate.value?.sceneKey, strategies }, null, 2)
})
const sdkJson = computed(() => {
  const params = {}
  selectedTemplate.value?.params.forEach((item) => {
    params[item.name] = formatParamValue(item, productSdkValues[item.name])
  })
  return JSON.stringify({ productId: appForm.id, productName: appForm.name, sdkTemplate: selectedTemplate.value?.id, params }, null, 2)
})

watch(currentPage, () => {
  productConfigVisible.value = false
  configProduct.value = null
})

function resetApp() {
  Object.assign(appQuery, { keyword: '', packageName: '', platform: '', group: '', type: '', series: '', owner: '', configStatus: '', status: '' })
}
function resetType() {
  Object.assign(typeQuery, { type: '', status: '' })
}
function resetSdk() {
  Object.assign(sdkQuery, { keyword: '', platform: '', env: '', status: '' })
}
function search() {
  page.value = 1
  ElMessage.success('查询完成')
}
function openAppDialog(row, mode = row ? 'edit' : 'add') {
  editingAppId.value = row?.id || null
  appDialogMode.value = mode
  appDialogTab.value = 'base'
  Object.assign(appForm, row ? { ...row, appId: `appid_${row.id}`, appKey: `key_${row.id}`, appSecret: `secret_${row.id}`, remark: '' } : { name: '', id: `G${Date.now().toString().slice(-5)}`, type: '模拟', group: '休闲组', series: '海外A', platform: currentPage.value === 'mini-game' ? '微信小游戏' : 'APP', packageName: '', owner: '', appId: '', appKey: '', appSecret: '', status: '启用', remark: '' })
  ensureProductSdkValues()
  appDialogVisible.value = true
}
function openProductConfig(row) {
  configProduct.value = row
  productConfigVisible.value = true
  Object.assign(appForm, { ...row, appId: `appid_${row.id}`, appKey: `key_${row.id}`, appSecret: `secret_${row.id}`, remark: '' })
  ensureProductSdkValues()
}
function backToProductList() {
  productConfigVisible.value = false
  configProduct.value = null
}
function saveApp() {
  if (!appForm.name || !appForm.id) return ElMessage.warning('请填写产品名称和产品ID')
  const payload = { id: appForm.id, name: appForm.name, type: appForm.type, group: appForm.group, series: appForm.series, platform: appForm.platform, packageName: appForm.packageName, owner: appForm.owner, configStatus: appForm.appId ? '已配置' : '未配置', status: appForm.status, updatedAt: '2026-05-08 11:48:00' }
  apps.value = editingAppId.value ? apps.value.map((item) => item.id === editingAppId.value ? payload : item) : [payload, ...apps.value]
  appDialogVisible.value = false
  ElMessage.success('基础信息已保存')
}
function openTypeDialog(row) {
  editingTypeId.value = row?.id || null
  Object.assign(typeForm, row ? { type: row.type, remark: row.remark, count: row.count, status: row.status } : { type: '', remark: '', count: 0, status: '启用' })
  typeDialogVisible.value = true
}
function saveType() {
  if (!typeForm.type) return ElMessage.warning('请填写产品类型')
  if (editingTypeId.value) productTypeRows.value = productTypeRows.value.map((row) => row.id === editingTypeId.value ? { ...row, ...typeForm } : row)
  else productTypeRows.value.unshift({ id: Math.max(...productTypeRows.value.map((row) => row.id)) + 1, ...typeForm, updatedAt: '2026-05-08 11:48:00' })
  typeDialogVisible.value = false
  ElMessage.success('保存成功')
}
async function removeType(row) {
  await ElMessageBox.confirm(`确认删除「${row.type}」？`, '删除确认', { type: 'warning', confirmButtonText: '删除', cancelButtonText: '取消' })
  productTypeRows.value = productTypeRows.value.filter((item) => item.id !== row.id)
}
function openSdkDialog(row) {
  editingTemplateId.value = row?.id || null
  Object.assign(sdkForm, row ? { id: row.id, name: row.name, scene: row.scene, status: row.status } : { id: `TPL-${Date.now().toString().slice(-4)}`, name: '', scene: '', status: '启用' })
  sdkDefinitions.value = row ? row.params.map((item) => ({ ...item })) : [{ label: '', name: '', type: 'text', required: false, options: '' }]
  sdkActiveTab.value = 'params'
  sdkDialogVisible.value = true
}
function importSdkJson() {
  sdkJsonImportVisible.value = true
}
function inferSdkType(value) {
  if (Array.isArray(value)) return 'array'
  if (typeof value === 'number') return 'number'
  if (typeof value === 'boolean') return 'boolean'
  return 'text'
}
function flattenJsonKeys(value, prefix = '') {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return []
  return Object.entries(value).flatMap(([key, child]) => {
    const name = prefix ? `${prefix}.${key}` : key
    if (child && typeof child === 'object' && !Array.isArray(child)) return flattenJsonKeys(child, name)
    return [{ label: name, name, type: inferSdkType(child), required: false, options: '' }]
  })
}
function applySdkJsonImport() {
  try {
    const parsed = JSON.parse(sdkImportJsonText.value || '{}')
    const fields = flattenJsonKeys(parsed)
    if (!fields.length) return ElMessage.warning('未识别到可导入的 JSON 字段')
    sdkDefinitions.value = fields
    sdkJsonImportVisible.value = false
    sdkActiveTab.value = 'params'
    ElMessage.success('已根据 JSON 模版生成参数定义')
  } catch {
    ElMessage.error('JSON 格式不正确')
  }
}
function saveSdk() {
  if (!sdkForm.name.trim()) return ElMessage.warning('请填写模板名称')
  const item = { id: sdkForm.id, name: sdkForm.name, scene: sdkForm.scene, status: sdkForm.status, updater: '空生', updatedAt: '2026-05-08 12:20:00', params: sdkDefinitions.value.map((param) => ({ ...param })) }
  sdkTemplates.value = editingTemplateId.value ? sdkTemplates.value.map((row) => row.id === editingTemplateId.value ? item : row) : [item, ...sdkTemplates.value]
  configRecords.value.unshift({ id: `R-${Date.now().toString().slice(-5)}`, action: editingTemplateId.value ? '更新模板' : '新建模板', name: item.name, operator: '空生', time: item.updatedAt })
  sdkDialogVisible.value = false
  ElMessage.success('模板已保存')
}
function addSdkDefinition() {
  sdkDefinitions.value.push({ label: '', name: '', type: 'text', required: false, options: '' })
}
function removeSdkDefinition(index) {
  sdkDefinitions.value.splice(index, 1)
}
function downloadText(filename, text) {
  const blob = new Blob([text], { type: 'application/json;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  link.click()
  URL.revokeObjectURL(url)
}
function exportSdk(row) {
  const json = row?.json || sdkJson.value
  const game = row?.game || appForm.name || 'sdk'
  const version = row?.version || selectedTemplate.value?.id || `sdk_${Date.now()}`
  const record = { id: `E-${Date.now().toString().slice(-5)}`, game, version, exporter: '空生', time: '2026-05-08 12:22:00', file: `${game}_${version}.json`, json }
  exportRecords.value.unshift(record)
  downloadText(record.file, json)
  ElMessage.success('JSON 已导出并记录')
}
function viewJson(json) {
  selectedJson.value = json
  jsonDialogVisible.value = true
}
function copyJson(json = selectedJson.value || sdkJson.value) {
  navigator.clipboard?.writeText(json)
  ElMessage.success('JSON 已复制')
}
function ensureProductSdkValues() {
  selectedTemplate.value?.params.forEach((item) => {
    if (productSdkValues[item.name] !== undefined) return
    if (item.type === 'boolean') productSdkValues[item.name] = item.defaultValue ?? false
    else if (item.type === 'array') productSdkValues[item.name] = []
    else productSdkValues[item.name] = item.defaultValue ?? ''
  })
}
function formatParamValue(item, value) {
  if (item.type === 'number') return Number(value || 0)
  if (item.type === 'boolean') return Boolean(value)
  if (item.type === 'array') return Array.isArray(value) ? value.filter(Boolean) : String(value || '').split(',').map((text) => text.trim()).filter(Boolean)
  return value ?? ''
}
function selectTemplate() {
  ensureProductSdkValues()
}
function addArrayValue(item) {
  if (!Array.isArray(productSdkValues[item.name])) productSdkValues[item.name] = []
  if (item.max && productSdkValues[item.name].length >= item.max) return ElMessage.warning(`最多配置 ${item.max} 个`)
  productSdkValues[item.name].push('')
}
function removeArrayValue(item, index) {
  productSdkValues[item.name].splice(index, 1)
}
function ensureAdValues() {
  if (!adQuery.game) adQuery.game = apps.value[0]?.name || ''
  if (!adQuery.country.length) adQuery.country = ['Australia', '+251']
  if (!adQuery.version.length) adQuery.version = ['1.3.0', '0.0.1']
}
function selectAdTemplate() {
  adStrategyRows.value = adStrategyRows.value.length ? [createAdStrategyRow(adStrategyRows.value[0])] : []
  ensureAdValues()
}
function getAdDefaultValue(field) {
  if (field.type === 'boolean') return false
  if (field.type === 'number') return null
  return ''
}
function createAdStrategyRow(source = {}) {
  const row = { split: source.split ?? null, enabled: source.enabled ?? false }
  selectedAdTemplate.value?.fields.forEach((field) => {
    row[field.key] = source[field.key] ?? getAdDefaultValue(field)
  })
  return row
}
function formatAdFieldValue(field, value) {
  if (field.type === 'number') return Number(value || 0)
  if (field.type === 'boolean') return Boolean(value)
  return value ?? ''
}
function addAdStrategyRow() {
  if (!adQuery.splitEnabled) return ElMessage.warning('请先开启分流开关')
  adStrategyRows.value.push(createAdStrategyRow())
}
function copyAdStrategyRow(row) {
  adStrategyRows.value.push(createAdStrategyRow(row))
  ElMessage.success('已复制一条策略，可继续调整数值')
}
function submitAdStrategy() {
  ensureAdValues()
  if (!adStrategyRows.value.length) return ElMessage.warning('请先补充策略')
  adStrategyRows.value.forEach((row, index) => {
    adStrategies.value.unshift({ id: `ADS-${Date.now().toString().slice(-4)}-${index + 1}`, game: adQuery.game || 'Coin Merge', country: adQuery.country.join(','), userType: adQuery.userType, version: adQuery.version.join(','), scene: selectedAdTemplate.value.scene, splitEnabled: adQuery.splitEnabled, split: Number(row.split || 0), enabled: Boolean(row.enabled), currentLevel: row.current_level ?? '-', admobFirst: row.admob_first ?? false, waitSeconds: row.wait_seconds ?? '-', dailyCap: row.daily_cap ?? '-', updatedAt: '2026-05-08 12:40:00' })
  })
  adStrategyDialogVisible.value = false
  ElMessage.success('广告策略已提交')
}
function openAdStrategyDialog(row) {
  if (row) {
    adQuery.game = row.game
    adQuery.country = row.country?.split(',').filter(Boolean) || []
    adQuery.version = row.version?.split(',').filter(Boolean) || []
    adQuery.userType = row.userType || '全用户'
    adQuery.splitEnabled = Boolean(row.splitEnabled)
    const template = adTemplates.value.find((item) => item.scene === row.scene)
    selectedAdTemplateId.value = template?.id || adTemplates.value[0]?.id
  }
  adStrategyRows.value = row ? [createAdStrategyRow({ split: row.split, enabled: row.enabled, wait_seconds: row.waitSeconds, daily_cap: row.dailyCap, current_level: row.currentLevel })] : [createAdStrategyRow()]
  ensureAdValues()
  adStrategyDialogVisible.value = true
}
function resetAdStrategy() {
  Object.assign(adQuery, { game: '', country: [], version: [], userType: '全用户', splitEnabled: false, sceneKey: '' })
  adStrategyRows.value = [createAdStrategyRow()]
  ensureAdValues()
}
function openAdTemplateDialog(row) {
  editingAdTemplateId.value = row?.id || null
  Object.assign(adTemplateForm, row ? { id: row.id, scene: row.scene, sceneKey: row.sceneKey, status: row.status } : { id: `ADTPL-${Date.now().toString().slice(-4)}`, scene: '', sceneKey: '', status: '启用' })
  adTemplateFields.value = row ? row.fields.map((field) => ({ label: field.label, key: field.key, type: field.type })) : [{ label: '', key: '', type: 'number' }]
  adTemplateDialogVisible.value = true
}
function addAdTemplateField() {
  adTemplateFields.value.push({ label: '', key: '', type: 'number' })
}
function removeAdTemplateField(index) {
  adTemplateFields.value.splice(index, 1)
}
function saveAdTemplate() {
  if (!adTemplateForm.scene || !adTemplateForm.sceneKey) return ElMessage.warning('请填写场景名称和场景Key')
  const item = { ...adTemplateForm, fields: adTemplateFields.value.map((field) => ({ ...field })) }
  adTemplates.value = editingAdTemplateId.value ? adTemplates.value.map((row) => row.id === editingAdTemplateId.value ? item : row) : [item, ...adTemplates.value]
  adTemplateDialogVisible.value = false
  ElMessage.success('广告策略模板已保存')
}
</script>

<template>
  <section class="product-page">
    <template v-if="productConfigVisible">
      <div class="config-page-head">
        <button class="back-btn" @click="backToProductList">返回</button>
        <span>SDK JSON配置</span>
        <span class="config-product-name">{{ configProduct?.name }} / {{ configProduct?.id }}</span>
      </div>
      <div class="sdk-config-page">
        <div class="sdk-config-scroll">
          <el-form label-position="top" class="sdk-page-form">
            <el-form-item label="SDK模版">
              <el-select v-model="selectedTemplateId" class="sdk-page-input" @change="selectTemplate">
                <el-option v-for="template in sdkTemplates" :key="template.id" :label="template.name" :value="template.id" />
              </el-select>
            </el-form-item>
            <section v-for="section in sdkConfigSections" :key="section.title" class="sdk-config-section">
              <h3>{{ section.title }}</h3>
              <p v-if="section.title === 'facebook游戏参数设置'" class="sdk-section-desc">用于facebook买量事件, SDK无实际逻辑运用，提供给研发使用，方便其获取</p>
              <template v-for="item in section.items" :key="item.name">
                <div v-if="item.type === 'array'" class="sdk-array-field">
                  <div class="sdk-array-title">{{ item.required ? '* ' : '' }}{{ item.label }}</div>
                  <div v-if="item.help" class="sdk-array-desc">{{ item.help }}</div>
                  <div class="sdk-array-box">
                    <div v-for="(_, index) in productSdkValues[item.name]" :key="`${item.name}-${index}`" class="sdk-array-row">
                      <el-input v-model="productSdkValues[item.name][index]" :placeholder="item.name" />
                      <el-button @click="removeArrayValue(item, index)">-</el-button>
                    </div>
                    <el-button class="sdk-array-add" :disabled="item.max && productSdkValues[item.name]?.length >= item.max" @click="addArrayValue(item)">+ <span v-if="item.max">({{ productSdkValues[item.name]?.length || 0 }} / {{ item.max }})</span></el-button>
                  </div>
                </div>
                <el-form-item v-else :label="`${item.required ? '* ' : ''}${item.label}：`" class="sdk-page-item">
                  <div v-if="item.help" class="sdk-field-help">{{ item.help }}</div>
                  <el-input v-if="item.type === 'text'" v-model="productSdkValues[item.name]" :placeholder="item.placeholder || `请输入${item.label}`" class="sdk-page-input" />
                  <el-input-number v-else-if="item.type === 'number'" v-model="productSdkValues[item.name]" :disabled="item.readonly" class="sdk-page-input" />
                  <div v-else-if="item.type === 'boolean'" class="sdk-switch-row">
                    <el-switch v-model="productSdkValues[item.name]" />
                    <span>{{ productSdkValues[item.name] ? item.onText || '已开启' : item.offText || '已关闭' }}</span>
                  </div>
                  <el-select v-else-if="item.type === 'select'" v-model="productSdkValues[item.name]" placeholder="请选择" class="sdk-page-input">
                    <el-option v-for="option in item.options.split(',').filter(Boolean)" :key="option" :label="option" :value="option" />
                  </el-select>
                </el-form-item>
              </template>
            </section>
          </el-form>
        </div>
        <div class="sdk-page-actions"><el-button @click="backToProductList">取消</el-button><el-button type="primary" @click="exportSdk()">保存</el-button></div>
      </div>
    </template>

    <template v-else-if="isAppPage">
      <div class="filter-strip multi">
        <el-input v-model="appQuery.keyword" placeholder="产品名称/ID" size="large" class="query-control" />
        <el-input v-model="appQuery.packageName" placeholder="包名" size="large" class="query-control" />
        <el-select v-model="appQuery.platform" placeholder="平台：请选择" size="large" class="query-control" clearable><el-option label="APP" value="APP" /><el-option label="微信小游戏" value="微信小游戏" /></el-select>
        <el-select v-model="appQuery.group" placeholder="产品组：请选择" size="large" class="query-control" clearable><el-option label="休闲组" value="休闲组" /><el-option label="益智组" value="益智组" /><el-option label="中重度" value="中重度" /></el-select>
        <el-select v-model="appQuery.type" placeholder="产品类型：请选择" size="large" class="query-control" clearable><el-option label="模拟" value="模拟" /><el-option label="益智" value="益智" /><el-option label="塔防" value="塔防" /><el-option label="消除" value="消除" /></el-select>
        <el-select v-model="appQuery.series" placeholder="产品系列：请选择" size="large" class="query-control" clearable><el-option label="海外A" value="海外A" /><el-option label="海外B" value="海外B" /><el-option label="海外C" value="海外C" /></el-select>
        <el-select v-model="appQuery.owner" placeholder="负责人：请选择" size="large" class="query-control" clearable><el-option label="汉娜" value="汉娜" /><el-option label="花海" value="花海" /><el-option label="露娜" value="露娜" /></el-select>
        <el-select v-model="appQuery.configStatus" placeholder="配置状态：请选择" size="large" class="query-control" clearable><el-option label="未配置" value="未配置" /><el-option label="已配置" value="已配置" /></el-select>
        <el-select v-model="appQuery.status" placeholder="状态：请选择" size="large" class="query-control" clearable><el-option label="启用" value="启用" /><el-option label="停用" value="停用" /></el-select>
        <el-button size="large" @click="resetApp">重置</el-button>
        <el-button type="primary" size="large" @click="search">查询</el-button>
        <el-button type="success" size="large" @click="openAppDialog()">添加</el-button>
        <el-button size="large">批量操作</el-button>
      </div>
      <div class="table-shell">
        <el-table :data="filteredApps" border height="100%" class="product-table">
          <el-table-column type="selection" width="56" />
          <el-table-column prop="name" label="产品名称" min-width="220" />
          <el-table-column prop="id" label="产品ID" width="110" />
          <el-table-column prop="platform" label="平台" width="110" />
          <el-table-column prop="packageName" label="包名" min-width="210" />
          <el-table-column prop="group" label="产品组" width="110" />
          <el-table-column prop="type" label="产品类型" width="110" />
          <el-table-column prop="series" label="产品系列" width="110" />
          <el-table-column prop="owner" label="负责人" width="110" />
          <el-table-column prop="configStatus" label="配置状态" width="120"><template #default="{ row }"><span class="dot" :class="{ ok: row.configStatus === '已配置' }"></span>{{ row.configStatus }}</template></el-table-column>
          <el-table-column prop="status" label="产品状态" width="110"><template #default="{ row }"><span class="status-pill" :class="{ disabled: row.status === '停用' }">{{ row.status }}</span></template></el-table-column>
          <el-table-column prop="updatedAt" label="创建时间" width="170" />
          <el-table-column label="操作" width="210" fixed="right"><template #default="{ row }"><button class="link-btn edit" @click="openAppDialog(row, 'edit')">编辑</button><button class="link-btn edit" @click="openProductConfig(row)">配置</button><button class="link-btn edit" @click="exportSdk({ game: row.name, version: 'manual_check', json: JSON.stringify(row, null, 2) })">下载JSON</button></template></el-table-column>
        </el-table>
        <div class="float-actions"><button title="应用中心"><Grid2X2 :size="15" /></button><button title="助手"><Sparkles :size="15" /></button></div>
      </div>
    </template>

    <template v-else-if="isSdkPage">
      <div class="filter-strip">
        <el-input v-model="sdkQuery.keyword" placeholder="SDK模版名称 / ID" size="large" class="query-control wide" />
        <el-select v-model="sdkQuery.platform" placeholder="平台" size="large" class="query-control" clearable><el-option label="APP" value="APP" /><el-option label="微信小游戏" value="微信小游戏" /></el-select>
        <el-select v-model="sdkQuery.env" placeholder="环境" size="large" class="query-control" clearable><el-option label="测试" value="测试" /><el-option label="预发" value="预发" /><el-option label="线上" value="线上" /></el-select>
        <el-select v-model="sdkQuery.status" placeholder="状态" size="large" class="query-control" clearable><el-option label="草稿" value="草稿" /><el-option label="已发布" value="已发布" /><el-option label="已回滚" value="已回滚" /></el-select>
        <el-button size="large" @click="resetSdk">重置</el-button>
        <el-button type="primary" size="large" @click="search">查询</el-button>
        <el-button type="success" size="large" :icon="Plus" @click="openSdkDialog()">新建模版</el-button>
      </div>
      <div class="table-shell sdk-shell">
        <el-tabs v-model="sdkTableTab" class="table-tabs">
          <el-tab-pane label="SDK模版列表" name="list">
            <el-table :data="filteredSdkConfigs" border height="100%" class="product-table">
              <el-table-column prop="id" label="模版ID" width="120" /><el-table-column prop="name" label="SDK模版名称" min-width="180" /><el-table-column prop="scene" label="适用场景" width="140" /><el-table-column prop="status" label="状态" width="110" /><el-table-column label="参数数量" width="110"><template #default="{ row }">{{ row.params.length }}</template></el-table-column><el-table-column prop="updater" label="更新人" width="100" /><el-table-column prop="updatedAt" label="更新时间" width="180" /><el-table-column label="操作" width="180" fixed="right"><template #default="{ row }"><button class="link-btn edit" @click="openSdkDialog(row)">编辑模版</button><button class="link-btn more" @click="viewJson(JSON.stringify(row.params, null, 2))">查看定义</button></template></el-table-column>
            </el-table>
          </el-tab-pane>
          <el-tab-pane label="模版变更记录" name="records">
            <el-table :data="configRecords" border height="100%" class="product-table"><el-table-column prop="id" label="记录ID" width="120" /><el-table-column prop="action" label="动作" width="120" /><el-table-column prop="name" label="模板名称" min-width="180" /><el-table-column prop="operator" label="操作人" width="120" /><el-table-column prop="time" label="时间" width="180" /></el-table>
          </el-tab-pane>
        </el-tabs>
        <div class="float-actions"><button title="应用中心"><Grid2X2 :size="15" /></button><button title="助手"><Sparkles :size="15" /></button></div>
      </div>
    </template>

    <template v-else-if="isJsonFilePage">
      <div class="filter-strip">
        <el-input placeholder="产品名称 / 产品ID / 文件名" size="large" class="query-control wide" />
        <el-button size="large">重置</el-button>
        <el-button type="primary" size="large" @click="search">查询</el-button>
      </div>
      <div class="table-shell">
        <el-table :data="exportRecords" border height="100%" class="product-table">
          <el-table-column prop="id" label="导出ID" width="130" />
          <el-table-column prop="game" label="游戏" min-width="160" />
          <el-table-column prop="version" label="配置版本" width="150" />
          <el-table-column prop="exporter" label="导出人" width="110" />
          <el-table-column prop="time" label="导出时间" width="180" />
          <el-table-column prop="file" label="文件名" min-width="240" />
          <el-table-column label="操作" width="220" fixed="right"><template #default="{ row }"><button class="link-btn edit" @click="viewJson(row.json)">查看JSON</button><button class="link-btn edit" @click="downloadText(row.file, row.json)">重新下载</button><button class="link-btn more" @click="copyJson(row.json)">复制</button></template></el-table-column>
        </el-table>
        <div class="float-actions"><button title="应用中心"><Grid2X2 :size="15" /></button><button title="助手"><Sparkles :size="15" /></button></div>
      </div>
    </template>

    <template v-else-if="isTypePage">
      <div class="filter-strip"><el-input v-model="typeQuery.type" placeholder="产品类型" size="large" class="query-control" /><el-select v-model="typeQuery.status" placeholder="状态：请选择" size="large" class="query-control" clearable><el-option label="启用" value="启用" /><el-option label="停用" value="停用" /></el-select><el-button size="large" @click="resetType">重置</el-button><el-button type="primary" size="large" @click="search">查询</el-button><el-button type="success" size="large" @click="openTypeDialog()">添加</el-button></div>
      <div class="table-shell"><el-table :data="filteredTypes" border height="100%" class="product-table"><el-table-column prop="id" label="ID" width="220" /><el-table-column prop="type" label="产品类型" width="220" /><el-table-column prop="remark" label="备注" min-width="220" /><el-table-column prop="count" label="关联产品" width="220" /><el-table-column prop="status" label="状态" width="220"><template #default="{ row }"><span class="status-pill">{{ row.status }}</span></template></el-table-column><el-table-column prop="updatedAt" label="更新时间" width="220" /><el-table-column label="操作" width="220" fixed="right"><template #default="{ row }"><button class="link-btn edit" @click="openTypeDialog(row)">编辑</button><button class="link-btn delete" @click="removeType(row)">删除</button></template></el-table-column></el-table><div class="float-actions"><button title="应用中心"><Grid2X2 :size="15" /></button><button title="助手"><Sparkles :size="15" /></button></div></div>
    </template>

    <template v-else-if="isAdStrategyPage">
      <div class="filter-strip">
        <el-select v-model="adQuery.game" placeholder="请选择游戏" size="large" class="query-control wide" clearable><el-option v-for="app in apps" :key="app.id" :label="app.name" :value="app.name" /></el-select>
        <el-select v-model="adQuery.sceneKey" placeholder="场景" size="large" class="query-control wide" clearable><el-option v-for="tpl in adTemplates" :key="tpl.id" :label="tpl.scene" :value="tpl.sceneKey" /></el-select>
        <el-button size="large" @click="resetAdStrategy">重置</el-button>
        <el-button type="primary" size="large" @click="search">搜索</el-button>
        <el-button type="success" size="large" @click="openAdStrategyDialog()">添加</el-button>
      </div>
      <div class="table-shell">
        <el-table :data="adStrategies" border height="100%" class="product-table ad-list-table">
          <el-table-column prop="scene" label="场景" min-width="220" />
          <el-table-column prop="country" label="国家/地区" width="100" />
          <el-table-column prop="userType" label="新老用户" width="100" />
          <el-table-column prop="version" label="版本" width="120" />
          <el-table-column label="分流开关" width="90"><template #default="{ row }"><span class="status-pill" :class="{ disabled: !row.splitEnabled }">{{ row.splitEnabled ? '开' : '关' }}</span></template></el-table-column>
          <el-table-column prop="id" label="策略ID" min-width="240" />
          <el-table-column prop="split" label="分流比例" width="100"><template #default="{ row }">{{ row.split }}%</template></el-table-column>
          <el-table-column label="广告开关" width="90"><template #default="{ row }"><span class="status-pill" :class="{ disabled: !row.enabled }">{{ row.enabled ? '开' : '关' }}</span></template></el-table-column>
          <el-table-column prop="currentLevel" label="当前关卡" width="100" />
          <el-table-column prop="admobFirst" label="AdMob优先" width="100" />
          <el-table-column prop="waitSeconds" label="广告等待时长(秒)" width="130" />
          <el-table-column prop="dailyCap" label="每日展示上限(次)" width="130" />
          <el-table-column label="操作" width="140" fixed="right"><template #default="{ row }"><button class="link-btn edit" @click="openAdStrategyDialog(row)">编辑</button><button class="link-btn edit" @click="openAdStrategyDialog(row)">复制</button><button class="link-btn delete">删除</button></template></el-table-column>
        </el-table>
        <div class="float-actions"><button title="应用中心"><Grid2X2 :size="15" /></button><button title="助手"><Sparkles :size="15" /></button></div>
      </div>
    </template>

    <template v-else-if="isAdTemplatePage">
      <div class="filter-strip"><el-input placeholder="场景名称 / Key" size="large" class="query-control wide" /><el-button type="primary" size="large" @click="search">查询</el-button><el-button type="success" size="large" @click="openAdTemplateDialog()">新建模板</el-button></div>
      <div class="table-shell">
        <el-table :data="adTemplates" border height="100%" class="product-table">
          <el-table-column prop="id" label="模板ID" width="130" />
          <el-table-column prop="scene" label="场景名称" min-width="220" />
          <el-table-column prop="sceneKey" label="场景Key" min-width="240" />
          <el-table-column label="字段数量" width="110"><template #default="{ row }">{{ row.fields.length }}</template></el-table-column>
          <el-table-column prop="status" label="状态" width="110"><template #default="{ row }"><span class="status-pill">{{ row.status }}</span></template></el-table-column>
          <el-table-column label="操作" width="180" fixed="right"><template #default="{ row }"><button class="link-btn edit" @click="openAdTemplateDialog(row)">编辑</button><button class="link-btn more" @click="viewJson(JSON.stringify(row.fields, null, 2))">查看字段</button></template></el-table-column>
        </el-table>
        <div class="float-actions"><button title="应用中心"><Grid2X2 :size="15" /></button><button title="助手"><Sparkles :size="15" /></button></div>
      </div>
    </template>

    <div v-if="!productConfigVisible" class="product-pagination"><el-pagination v-model:current-page="page" v-model:page-size="pageSize" size="large" :page-sizes="[20, 50, 100]" :total="isAdTemplatePage ? adTemplates.length : isAdStrategyPage ? adStrategies.length : isJsonFilePage ? exportRecords.length : isSdkPage ? filteredSdkConfigs.length : isTypePage ? filteredTypes.length : filteredApps.length" layout="prev, pager, next, sizes, jumper, total" /></div>

    <el-dialog v-model="appDialogVisible" :title="appDialogMode === 'add' ? '添加游戏' : appDialogMode === 'edit' ? '编辑基础信息' : '产品配置'" width="860px">
      <el-tabs v-model="appDialogTab" tab-position="left" class="config-tabs compact">
        <el-tab-pane label="基础信息" name="base">
          <el-form label-width="110px" class="dialog-form">
            <el-form-item label="产品名称" required><el-input v-model="appForm.name" /></el-form-item>
            <el-form-item label="产品ID" required><el-input v-model="appForm.id" /></el-form-item>
            <el-form-item label="平台"><el-select v-model="appForm.platform"><el-option label="APP" value="APP" /><el-option label="微信小游戏" value="微信小游戏" /></el-select></el-form-item>
            <el-form-item label="包名"><el-input v-model="appForm.packageName" /></el-form-item>
            <el-form-item label="产品类型"><el-select v-model="appForm.type"><el-option label="模拟" value="模拟" /><el-option label="益智" value="益智" /><el-option label="塔防" value="塔防" /><el-option label="消除" value="消除" /></el-select></el-form-item>
            <el-form-item label="AppID"><el-input v-model="appForm.appId" placeholder="基础接入ID" /></el-form-item>
            <el-form-item label="AppKey"><el-input v-model="appForm.appKey" /></el-form-item>
            <el-form-item label="AppSecret"><el-input v-model="appForm.appSecret" /></el-form-item>
            <el-form-item label="负责人"><el-input v-model="appForm.owner" /></el-form-item>
            <el-form-item label="状态"><el-radio-group v-model="appForm.status"><el-radio-button label="启用" value="启用" /><el-radio-button label="停用" value="停用" /></el-radio-group></el-form-item>
          </el-form>
        </el-tab-pane>
      </el-tabs>
      <template #footer><el-button @click="appDialogVisible = false">取消</el-button><el-button type="primary" @click="saveApp">确定</el-button></template>
    </el-dialog>

    <el-dialog v-model="typeDialogVisible" :title="editingTypeId ? '编辑产品类型' : '添加产品类型'" width="420px"><el-form label-width="86px"><el-form-item label="产品类型"><el-input v-model="typeForm.type" /></el-form-item><el-form-item label="备注"><el-input v-model="typeForm.remark" /></el-form-item><el-form-item label="关联产品"><el-input-number v-model="typeForm.count" :min="0" /></el-form-item><el-form-item label="状态"><el-radio-group v-model="typeForm.status"><el-radio-button label="启用" value="启用" /><el-radio-button label="停用" value="停用" /></el-radio-group></el-form-item></el-form><template #footer><el-button @click="typeDialogVisible = false">取消</el-button><el-button type="primary" @click="saveType">确定</el-button></template></el-dialog>

    <el-dialog v-model="sdkDialogVisible" title="SDK模版" width="1080px" class="config-dialog">
      <el-tabs v-model="sdkActiveTab" tab-position="left" class="config-tabs">
        <el-tab-pane label="模版信息" name="base"><h3>SDK模版</h3><el-form label-width="110px" class="dialog-form"><el-form-item label="模版ID" required><el-input v-model="sdkForm.id" /></el-form-item><el-form-item label="模版名称" required><el-input v-model="sdkForm.name" /></el-form-item><el-form-item label="适用场景"><el-input v-model="sdkForm.scene" placeholder="例：微信小游戏 / 通用广告" /></el-form-item><el-form-item label="状态"><el-radio-group v-model="sdkForm.status"><el-radio-button label="启用" value="启用" /><el-radio-button label="停用" value="停用" /></el-radio-group></el-form-item></el-form></el-tab-pane>
        <el-tab-pane label="参数定义" name="params"><h3>参数定义器</h3><div class="section-title">这里由开发侧维护模板：显示名称给运营看，参数名称用于真实 JSON 下发。也可以导入 JSON 模版自动生成字段。</div><div class="template-actions"><el-button type="primary" plain @click="importSdkJson">导入JSON模版</el-button><el-button type="primary" plain @click="addSdkDefinition">添加参数</el-button></div><div v-for="(item, index) in sdkDefinitions" :key="index" class="sdk-row template-row"><el-input v-model="item.label" placeholder="显示名称（例：广告策略）" /><el-input v-model="item.name" placeholder="真实参数名称（例：ad_strategy）" /><el-select v-model="item.type"><el-option label="文本" value="text" /><el-option label="数字" value="number" /><el-option label="开关" value="boolean" /><el-option label="下拉枚举" value="select" /><el-option label="数组" value="array" /></el-select><el-input v-model="item.options" :disabled="item.type !== 'select'" placeholder="下拉选项，英文逗号分隔" /><el-checkbox v-model="item.required">必填</el-checkbox><el-button @click="removeSdkDefinition(index)">-</el-button></div></el-tab-pane>
      </el-tabs>
      <template #footer><el-button @click="sdkDialogVisible = false">取消</el-button><el-button type="primary" @click="saveSdk">保存模版</el-button></template>
    </el-dialog>
    <el-dialog v-model="sdkJsonImportVisible" title="导入JSON模版生成参数定义" width="720px">
      <div class="section-title">粘贴 JSON 模版后，系统会把 key 转为参数真实名称，并根据 value 类型推断字段格式；这里不导入运营配置值。</div>
      <el-input v-model="sdkImportJsonText" type="textarea" :rows="14" />
      <template #footer><el-button @click="sdkJsonImportVisible = false">取消</el-button><el-button type="primary" @click="applySdkJsonImport">识别参数</el-button></template>
    </el-dialog>
    <el-dialog v-model="jsonDialogVisible" title="JSON快照" width="680px"><pre>{{ selectedJson }}</pre><template #footer><el-button @click="copyJson()">复制</el-button><el-button type="primary" @click="jsonDialogVisible = false">关闭</el-button></template></el-dialog>
    <el-dialog v-model="adTemplateDialogVisible" :title="editingAdTemplateId ? '编辑广告策略模板' : '新建广告策略模板'" width="920px">
      <el-form label-width="110px" class="dialog-form">
        <el-form-item label="模板ID"><el-input v-model="adTemplateForm.id" /></el-form-item>
        <el-form-item label="场景名称"><el-input v-model="adTemplateForm.scene" placeholder="例：插屏场景-关卡胜利" /></el-form-item>
        <el-form-item label="场景Key"><el-input v-model="adTemplateForm.sceneKey" placeholder="例：SCENE_INTER_LEVEL_WIN" /></el-form-item>
        <el-form-item label="状态"><el-radio-group v-model="adTemplateForm.status"><el-radio-button label="启用" value="启用" /><el-radio-button label="停用" value="停用" /></el-radio-group></el-form-item>
      </el-form>
      <div class="section-title">预设字段（开发只定义显示名称、真实字段名和格式，具体数值由运营在广告策略页填写）</div>
      <div v-for="(field, index) in adTemplateFields" :key="index" class="sdk-row ad-template-row">
        <el-input v-model="field.label" placeholder="字段显示名" />
        <el-input v-model="field.key" placeholder="真实字段名 / JSON Key" />
        <el-select v-model="field.type"><el-option label="文本" value="text" /><el-option label="数字" value="number" /><el-option label="开关" value="boolean" /></el-select>
        <el-button @click="removeAdTemplateField(index)">-</el-button>
      </div>
      <el-button type="primary" plain @click="addAdTemplateField">添加字段</el-button>
      <template #footer><el-button @click="adTemplateDialogVisible = false">取消</el-button><el-button type="primary" @click="saveAdTemplate">确定</el-button></template>
    </el-dialog>
    <el-dialog v-model="adStrategyDialogVisible" title="添加广告策略" width="1180px" class="ad-strategy-dialog">
      <div class="ad-form-card dialog-card">
        <div class="ad-grid">
          <label>游戏选择</label>
          <el-select v-model="adQuery.game" placeholder="请选择游戏" @change="ensureAdValues"><el-option v-for="app in apps" :key="app.id" :label="app.name" :value="app.name" /></el-select>
          <label>场景选择</label>
          <el-select v-model="selectedAdTemplateId" placeholder="请选择场景" filterable @change="selectAdTemplate"><el-option v-for="tpl in adTemplates" :key="tpl.id" :label="`${tpl.scene}(${tpl.sceneKey})`" :value="tpl.id" /></el-select>
          <label>国家/地区</label>
          <el-select v-model="adQuery.country" multiple collapse-tags placeholder="请选择国家/地区"><el-option label="Australia" value="Australia" /><el-option label="+251" value="+251" /><el-option label="US" value="US" /><el-option label="JP" value="JP" /></el-select>
          <label>游戏版本</label>
          <el-select v-model="adQuery.version" multiple collapse-tags placeholder="输入游戏版本，不填则默认"><el-option label="1.3.0" value="1.3.0" /><el-option label="0.0.1" value="0.0.1" /><el-option label="all" value="all" /></el-select>
          <label>新老用户</label>
          <el-radio-group v-model="adQuery.userType" class="ad-user-radio"><el-radio label="新用户" value="新用户" /><el-radio label="老用户" value="老用户" /><el-radio label="全用户" value="全用户" /></el-radio-group>
          <label>分流开关</label>
          <el-switch v-model="adQuery.splitEnabled" />
          <label>广告策略</label>
          <el-button type="primary" plain :disabled="!adQuery.splitEnabled" @click="addAdStrategyRow">添加策略</el-button>
          <label>条件</label>
          <div class="condition-tags readonly"><el-tag v-for="field in selectedAdTemplate?.fields" :key="field.key">{{ field.label }}</el-tag></div>
        </div>
        <div class="ad-field-table">
          <table>
            <thead>
              <tr><th>分流比例</th><th>广告开关</th><th v-for="field in selectedAdTemplate?.fields" :key="field.key">{{ field.label }}</th><th>操作</th></tr>
            </thead>
            <tbody>
              <tr v-for="(row, rowIndex) in adStrategyRows" :key="rowIndex">
                <td><el-input-number v-model="row.split" :min="0" :max="100" /></td>
                <td><el-switch v-model="row.enabled" /></td>
                <td v-for="field in selectedAdTemplate?.fields" :key="field.key">
                  <el-input-number v-if="field.type === 'number'" v-model="row[field.key]" />
                  <el-switch v-else-if="field.type === 'boolean'" v-model="row[field.key]" />
                  <el-input v-else v-model="row[field.key]" />
                </td>
                <td><button class="link-btn edit" @click="copyAdStrategyRow(row)">复制</button></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
      <template #footer><el-button @click="adStrategyDialogVisible = false">取消</el-button><el-button @click="resetAdStrategy">重置</el-button><el-button type="primary" @click="submitAdStrategy">提交配置</el-button></template>
    </el-dialog>
  </section>
</template>

<style scoped>
.product-page{height:100%;padding:8px;display:flex;flex-direction:column;gap:8px;background:#f4f6f8;overflow:hidden}.filter-strip{min-height:58px;background:#fff;border-radius:4px;padding:8px;display:flex;align-items:center;gap:8px}.filter-strip.multi{flex-wrap:wrap}.query-control{width:200px;flex:0 0 200px}.query-control.wide{width:260px;flex-basis:260px}.filter-strip :deep(.el-input__wrapper),.filter-strip :deep(.el-select__wrapper){height:40px;box-shadow:0 0 0 1px #dfe5ee inset}.filter-strip :deep(.el-input),.filter-strip :deep(.el-select),.filter-strip :deep(.el-button){height:40px}.table-shell{flex:1;min-height:0;background:#fff;padding:8px 8px 0;position:relative}.sdk-shell{padding-top:0}.table-tabs{height:100%}.table-tabs :deep(.el-tabs__content){height:calc(100% - 56px)}.table-tabs :deep(.el-tab-pane){height:100%}.product-table{width:100%}.ad-list-table :deep(.cell){white-space:normal}.product-table :deep(.el-table__header th){height:48px;background:#fafafa;color:#101827;font-size:14px;font-weight:700}.product-table :deep(.el-table__row td){height:48px;color:#030712;font-size:14px}.status-pill{display:inline-flex;height:24px;align-items:center;padding:0 9px;border-radius:5px;background:#def8e4;color:#00b42a;font-size:12px;line-height:24px}.status-pill.disabled{background:#eef1f5;color:#667085}.dot{width:8px;height:8px;border-radius:50%;display:inline-block;background:#ef4444;margin-right:6px}.dot.ok{background:#00b42a}.link-btn{border:0;background:transparent;padding:0 6px;cursor:pointer}.link-btn.edit{color:#0057ff}.link-btn.delete{color:#f0132f}.link-btn.more{color:#175cd3}.float-actions{position:absolute;right:-7px;bottom:138px;display:flex;flex-direction:column;gap:16px}.float-actions button{width:32px;height:32px;border-radius:50%;border:0;background:#fff;box-shadow:0 3px 12px rgba(148,163,184,.25);color:#f28aac}.product-pagination{height:60px;background:#fff;border-radius:0 0 8px 8px;display:flex;align-items:center;justify-content:flex-end;padding:0 18px}.dialog-form{max-width:760px}.config-tabs{min-height:560px}.config-tabs :deep(.el-tabs__header){width:150px}.config-tabs :deep(.el-tabs__item){height:44px;justify-content:flex-start}.config-tabs h3{margin:6px 0 20px;font-size:18px}.section-title{height:36px;margin-bottom:14px;padding:0 16px;display:flex;align-items:center;background:#f5f6f8;font-weight:700}.sdk-row{display:grid;grid-template-columns:1.2fr 1.2fr 120px minmax(140px,1fr) 76px 42px;gap:8px;align-items:center;margin-bottom:10px}.ad-template-row{grid-template-columns:1.4fr 1.4fr 120px 42px}.json-tools{display:flex;gap:8px;justify-content:flex-end;margin-bottom:10px}.muted-tip{margin-left:12px;color:#98a2b3;font-size:12px}pre{margin:0;padding:14px;min-height:390px;overflow:auto;background:#fbfcfe;border:1px solid #e5eaf2;color:#0f172a;font-size:12px;line-height:1.6}.ad-form-card{min-height:610px;background:#fff;padding:24px 16px;box-shadow:0 2px 10px rgba(15,23,42,.06)}.ad-form-card.dialog-card{min-height:430px;box-shadow:none;padding:4px}.ad-grid{display:grid;grid-template-columns:110px 220px 110px 560px;gap:22px 10px;align-items:center}.ad-grid label{font-weight:700;color:#263445}.condition-tags{width:400px;min-height:88px;border:1px solid #d9e1ec;border-radius:3px;padding:6px;display:flex;gap:6px;flex-wrap:wrap}.condition-tags.readonly{background:#fbfcfe}.ad-field-table{margin-top:52px;overflow:auto}.ad-field-table table{width:100%;border-collapse:collapse}.ad-field-table th,.ad-field-table td{border:1px solid #d9e1ec;padding:10px;text-align:center;white-space:nowrap}.ad-field-table th{font-weight:700;background:#fff}
.config-page-head{height:42px;background:#fff;border-bottom:1px solid #d8dee8;display:flex;align-items:center;gap:12px;padding:0 14px;color:#64748b}.back-btn{border:0;background:transparent;color:#344054;cursor:pointer;font-size:14px}.config-product-name{color:#2563eb}.sdk-config-page{flex:1;min-height:0;overflow:auto;background:#fff;padding:18px 0 96px 20px;position:relative}.sdk-page-form{width:860px;max-width:calc(100vw - 360px)}.sdk-page-item{margin-bottom:18px}.sdk-page-input{width:860px;max-width:100%}.sdk-page-form :deep(.el-form-item__label){font-weight:700;color:#101827;line-height:20px}.sdk-config-section{margin:22px 0 28px}.sdk-config-section h3{margin:0 0 10px;font-size:15px;font-weight:700;color:#101827}.sdk-section-desc,.sdk-field-help{margin:-2px 0 8px;color:#667085;font-size:12px;line-height:1.6}.sdk-array-field{width:860px;max-width:calc(100vw - 360px);margin:22px 0}.sdk-array-title{font-weight:700;color:#101827;margin-bottom:6px}.sdk-array-desc{font-size:12px;color:#667085;margin-bottom:8px;line-height:1.6}.sdk-array-box{min-height:64px;background:#f5f5f5;border:1px solid #e5e7eb;padding:14px;display:flex;flex-direction:column;gap:8px}.sdk-array-row{display:grid;grid-template-columns:1fr 42px;gap:8px}.sdk-array-add{align-self:flex-end;min-width:160px}.sdk-switch-row{height:32px;display:flex;align-items:center;gap:16px;color:#344054}.sdk-page-actions{position:sticky;bottom:-96px;width:100%;height:64px;margin-left:-20px;display:flex;align-items:center;justify-content:flex-start;gap:10px;background:#fff;padding:0 0 0 20px;border-top:1px solid #edf0f5;box-shadow:0 -6px 16px rgba(15,23,42,.04)}.sdk-page-actions .el-button:first-child{margin-left:760px}.template-actions{display:flex;gap:8px;margin-bottom:12px}
:deep(.el-overlay-dialog){display:flex;align-items:center;justify-content:center;padding:24px 0}:deep(.el-dialog){margin:0!important;max-height:82vh;display:flex;flex-direction:column;overflow:hidden}:deep(.el-dialog__header){flex:0 0 auto;border-bottom:1px solid #e5eaf2;padding:18px 24px 16px}:deep(.el-dialog__body){flex:1 1 auto;min-height:0;overflow:auto;padding:20px 24px}:deep(.el-dialog__footer){flex:0 0 auto;border-top:1px solid #e5eaf2;padding:12px 24px;background:#fff}.config-dialog :deep(.el-dialog){height:82vh}.ad-strategy-dialog :deep(.el-dialog){height:78vh}
.sdk-config-page{padding:0!important;overflow:hidden!important;display:flex;flex-direction:column;background:#fff}.sdk-config-scroll{flex:1;min-height:0;overflow:auto;padding:18px 0 32px 20px}.sdk-page-actions{position:relative!important;bottom:auto!important;flex:0 0 64px;width:100%;height:64px;margin-left:0!important;display:flex;align-items:center;justify-content:flex-start;gap:10px;background:#fff;padding:0 0 0 780px!important;border-top:1px solid #edf0f5;box-shadow:0 -6px 16px rgba(15,23,42,.04)}.sdk-page-actions .el-button:first-child{margin-left:0!important}
.ad-strategy-dialog :deep(.el-dialog__body){padding:22px 42px}.ad-strategy-dialog .ad-form-card.dialog-card{padding:0;min-height:430px}.ad-strategy-dialog .ad-grid{grid-template-columns:88px 220px 128px 560px;column-gap:8px;row-gap:20px;align-items:center}.ad-strategy-dialog .ad-grid > label{color:#1f2937;font-weight:700;text-align:left;white-space:nowrap}.ad-strategy-dialog .ad-grid > label:nth-of-type(2n){margin-left:42px}.ad-strategy-dialog .ad-grid :deep(.el-select),.ad-strategy-dialog .ad-grid :deep(.el-button){width:100%}.ad-strategy-dialog .ad-grid :deep(.el-radio-group){display:flex;flex-wrap:nowrap;align-items:center;gap:12px;width:220px}.ad-strategy-dialog .ad-grid :deep(.el-radio){margin-right:0!important;margin-left:0!important;white-space:nowrap;flex:0 0 auto}.ad-strategy-dialog .ad-grid :deep(.el-radio__label){padding-left:5px}.ad-strategy-dialog .condition-tags.readonly{width:100%;min-height:88px;background:#f3f5f8;border-color:#d8dee8;color:#8a94a6;cursor:not-allowed;pointer-events:none}.ad-strategy-dialog .condition-tags.readonly :deep(.el-tag){background:#eef2f7;border-color:#d8dee8;color:#8a94a6}.ad-strategy-dialog .ad-field-table{margin-top:42px}
.ad-strategy-dialog .ad-grid .ad-user-radio{display:flex!important;gap:0!important;width:220px}.ad-strategy-dialog .ad-grid .ad-user-radio :deep(.el-radio){margin:0 16px 0 0!important}.ad-strategy-dialog .ad-grid .ad-user-radio :deep(.el-radio:last-child){margin-right:0!important}.ad-strategy-dialog .ad-grid .ad-user-radio :deep(.el-radio__label){padding-left:5px!important}
</style>
