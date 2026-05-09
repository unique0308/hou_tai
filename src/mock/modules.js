export const sectionCopy = {
  home: {
    title: '运营工作台',
    tag: '首页',
    metrics: [
      ['今日花费', '286,419.34', '+8.6%'],
      ['新增安装', '168,204', '+3.2%'],
      ['待处理任务', '12', '-2'],
      ['异常告警', '3', '+1'],
    ],
  },
  product: {
    title: '产品列表',
    tag: '产品',
    metrics: [
      ['在线产品', '28', '+2'],
      ['发布版本', '146', '+7'],
      ['活跃地区', '63', '+4'],
      ['渠道包', '319', '+18'],
    ],
  },
  tool: {
    title: '数据字典',
    tag: '工具',
    metrics: [
      ['可用工具', '18', '+1'],
      ['今日导出', '54', '+11'],
      ['调试事件', '1,238', '+6.8%'],
      ['定时任务', '32', '稳定'],
    ],
  },
  manage: {
    title: '账号管理',
    tag: '管理',
    metrics: [
      ['成员数', '86', '+3'],
      ['角色组', '12', '稳定'],
      ['本周审计', '428', '+9.1%'],
      ['待审批', '5', '-1'],
    ],
  },
}

export const sectionTables = {
  home: [
    { name: 'APP 新用户分析', owner: '数据运营', status: '已更新', time: '2026-05-07 10:58' },
    { name: 'TikTok投放看板', owner: '买量组', status: '已更新', time: '2026-05-07 10:41' },
    { name: 'SDK初始化监控', owner: '技术运营', status: '待确认', time: '2026-05-07 09:36' },
    { name: 'Adj-数据核对', owner: 'BI', status: '处理中', time: '2026-05-06 22:18' },
  ],
  product: [
    { name: 'Coin Merge', owner: '发行一组', status: '在线', time: 'v2.18.0' },
    { name: 'Puzzle Hero', owner: '发行二组', status: '灰度', time: 'v1.42.3' },
    { name: 'Wonder Slots', owner: '商业化', status: '在线', time: 'v3.7.1' },
    { name: 'Magic Blast', owner: '增长组', status: '待发布', time: 'v0.9.8' },
  ],
  tool: [
    { name: '事件埋点调试器', owner: '数据平台', status: '可用', time: '近 1 分钟' },
    { name: '报表导出中心', owner: 'BI', status: '排队 2 个', time: '近 3 分钟' },
    { name: 'SQL 模板库', owner: '分析组', status: '可用', time: '近 12 分钟' },
    { name: '定时任务调度', owner: '平台', status: '运行中', time: '近 20 分钟' },
  ],
  manage: [
    { name: '空生', owner: '数据运营', status: '启用', time: '最后登录 10:58' },
    { name: '发行管理员', owner: '发行中心', status: '启用', time: '最后登录 10:21' },
    { name: 'BI 只读角色', owner: '数据平台', status: '启用', time: '权限 36 项' },
    { name: '外包观察员', owner: '项目组', status: '停用', time: '权限 4 项' },
  ],
}

export const toolCards = [
  '新增产品',
  '配置渠道',
  '创建报表',
  '导出数据',
  '权限审批',
  '查看日志',
]
