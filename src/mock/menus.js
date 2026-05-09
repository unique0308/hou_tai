export const topTabs = [
  { key: 'home', label: '首页', path: '/home/workbench' },
  { key: 'dashboard', label: '看板', path: '/dashboard' },
  { key: 'product', label: '产品', path: '/product/app-list' },
  { key: 'tool', label: '工具', path: '/tool/data-dictionary' },
  { key: 'manage', label: '管理', path: '/manage/account' },
]

export const menuGroups = [
  {
    title: '系统看板',
    items: [
      { id: 'adjust-overview', title: 'Adjust 整体概览', tag: '整体概览' },
      { id: 'sdk-overview', title: 'SDK 整体概览', tag: 'SDK 概览' },
      { id: 'app-new-user', title: 'APP 新用户分析', tag: 'APP 新用户' },
      { id: 'ad-aggregation', title: '广告聚合看板', tag: '广告聚合' },
      { id: 'is-cohort', title: 'IS Cohort看板', tag: 'Cohort' },
      { id: 'max-cohort', title: 'MAX Cohort看板', tag: 'Cohort' },
      { id: 'sdk-monitor', title: 'SDK初始化监控', tag: '初始化监控' },
      { id: 'tiktok-level', title: 'TikTok开平看板', tag: 'TikTok' },
      { id: 'tiktok-placement', title: 'TikTok投放看板', tag: 'TikTok' },
      { id: 'tiktok-transform', title: 'TikTok转化分析', tag: 'TikTok' },
      { id: 'tiktok-lost', title: 'TikTok失卡分析', tag: 'TikTok' },
      { id: 'tiktok-new-user', title: 'TikTok新用户分析', tag: 'TikTok' },
    ],
  },
  {
    title: '共享看板',
    items: [{ id: 'adj-check', title: 'Adj-数据核对', tag: '数据核对' }],
  },
  {
    title: '我的看板',
    items: [
      { id: 'favorite-roas', title: 'ROAS 追踪', tag: '我的看板' },
      { id: 'weekly-review', title: '周报复盘', tag: '我的看板' },
    ],
  },
]

export const moduleMenus = {
  home: [
    {
      title: '工作台',
      items: [
        { id: 'workbench', title: '运营工作台', tag: '首页', section: 'home' },
        { id: 'quick-access', title: '快捷入口', tag: '入口', section: 'home' },
        { id: 'message-center', title: '消息中心', tag: '消息', section: 'home' },
      ],
    },
    {
      title: '常用页面',
      items: [
        { id: 'recent-reports', title: '最近看板', tag: '最近', section: 'home' },
        { id: 'todo-review', title: '待办审批', tag: '审批', section: 'home' },
      ],
    },
  ],
  dashboard: menuGroups.map((group) => ({
    ...group,
    items: group.items.map((item) => ({ ...item, section: 'dashboard' })),
  })),
  product: [
    {
      title: '产品管理',
      items: [
        { id: 'app-list', title: 'APP应用', tag: 'APP应用', section: 'product' },
        { id: 'mini-game', title: '小游戏', tag: '小游戏', section: 'product' },
        { id: 'product-group', title: '产品组', tag: '产品组', section: 'product' },
        { id: 'product-type', title: '产品类型', tag: '产品类型', section: 'product' },
        { id: 'json-file', title: 'JSON文件', tag: 'JSON文件', section: 'product' },
      ],
    },
    {
      title: '平台管理',
      items: [
        { id: 'platform-config', title: '平台配置', tag: '平台配置', section: 'product' },
        { id: 'sdk-config', title: 'SDK模版', tag: 'SDK模版', section: 'product' },
        { id: 'developer-account', title: '开发者账号', tag: '开发者账号', section: 'product' },
      ],
    },
    {
      title: '广告投放',
      items: [
        { id: 'ad-strategy', title: '广告策略', tag: '广告策略', section: 'product' },
        { id: 'ad-strategy-template', title: '广告策略模板', tag: '广告策略模板', section: 'product' },
      ],
    },
    {
      title: '资产管理',
      items: [
        { id: 'tiktok-account', title: 'Tiktok账户', tag: 'Tiktok账户', section: 'product' },
      ],
    },
  ],
  tool: [
    {
      title: '数据工具',
      items: [
        { id: 'data-dictionary', title: '数据字典', tag: '字典', section: 'tool' },
        { id: 'event-debug', title: '事件调试', tag: '调试', section: 'tool' },
        { id: 'sql-template', title: 'SQL 模板', tag: 'SQL', section: 'tool' },
      ],
    },
    {
      title: '效率工具',
      items: [
        { id: 'export-center', title: '导出中心', tag: '导出', section: 'tool' },
        { id: 'task-schedule', title: '定时任务', tag: '任务', section: 'tool' },
      ],
    },
  ],
  manage: [
    {
      title: '组织权限',
      items: [
        { id: 'account', title: '账号管理', tag: '账号', section: 'manage' },
        { id: 'role', title: '角色权限', tag: '权限', section: 'manage' },
        { id: 'department', title: '部门管理', tag: '部门', section: 'manage' },
      ],
    },
    {
      title: '系统管理',
      items: [
        { id: 'audit-log', title: '操作日志', tag: '日志', section: 'manage' },
        { id: 'system-setting', title: '系统设置', tag: '设置', section: 'manage' },
      ],
    },
  ],
}

export const getMenuGroups = (section = 'dashboard') => moduleMenus[section] || moduleMenus.dashboard

export const findMenuById = (id) => {
  const items = Object.values(moduleMenus).flatMap((groups) => groups.flatMap((group) => group.items))
  return items.find((item) => item.id === id) || items[2]
}
