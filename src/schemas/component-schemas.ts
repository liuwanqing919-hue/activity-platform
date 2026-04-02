import { ComponentSchema } from '../types/schema'

/**
 * 全部组件 Schema 注册表
 * 每个组件定义了：类型、分类、属性面板配置、默认值
 */

export const componentSchemas: ComponentSchema[] = [
  // ==================== 基础组件 ====================

  /** 文本组件 */
  {
    type: 'Text',
    name: '文本',
    category: 'basic',
    icon: 'FontSizeOutlined',
    description: '展示标题、正文等文本内容',
    defaultSize: { width: 1920, height: 50 },
    props: [
      { name: 'content', label: '文本内容', type: 'string', defaultValue: '请输入文本内容', group: '内容' },
      { name: 'fontSize', label: '字体大小', type: 'number', defaultValue: 16, min: 12, max: 72, unit: 'px', group: '样式' },
      { name: 'color', label: '字体颜色', type: 'color', defaultValue: '#333333', group: '样式' },
      { name: 'fontWeight', label: '字体粗细', type: 'select', defaultValue: 'normal', group: '样式', options: [
        { label: '正常', value: 'normal' }, { label: '粗体', value: 'bold' }, { label: '更粗', value: '800' }
      ]},
      { name: 'textAlign', label: '对齐方式', type: 'select', defaultValue: 'center', group: '样式', options: [
        { label: '左对齐', value: 'left' }, { label: '居中', value: 'center' }, { label: '右对齐', value: 'right' }
      ]},
      { name: 'lineHeight', label: '行高', type: 'number', defaultValue: 1.6, min: 1, max: 3, step: 0.1, group: '样式' },
      { name: 'backgroundColor', label: '背景色', type: 'color', defaultValue: 'transparent', group: '样式' },
      { name: 'padding', label: '内边距', type: 'padding', defaultValue: { top: 8, right: 16, bottom: 8, left: 16 }, group: '样式' },
    ],
    events: [{ name: 'onClick', label: '点击事件', params: [{ name: 'event', type: 'MouseEvent', label: '点击事件对象' }] }],
  },

  /** 图片组件 */
  {
    type: 'Image',
    name: '图片',
    category: 'basic',
    icon: 'PictureOutlined',
    description: '展示单张图片',
    defaultSize: { width: 1920, height: 500 },
    minSize: { width: 50, height: 50 },
    props: [
      { name: 'src', label: '图片地址', type: 'image', defaultValue: '', placeholder: '请输入图片URL或上传图片', group: '内容' },
      { name: 'alt', label: '替代文本', type: 'string', defaultValue: '', group: '内容' },
      { name: 'objectFit', label: '填充模式', type: 'select', defaultValue: 'cover', group: '样式', options: [
        { label: '覆盖(cover)', value: 'cover' }, { label: '包含(contain)', value: 'contain' },
        { label: '填充(fill)', value: 'fill' }, { label: '原始(none)', value: 'none' }
      ]},
      { name: 'borderRadius', label: '圆角', type: 'number', defaultValue: 0, min: 0, max: 50, unit: 'px', group: '样式' },
      { name: 'mode', label: '点击行为', type: 'select', defaultValue: 'none', group: '交互', options: [
        { label: '无', value: 'none' }, { label: '打开链接', value: 'link' }, { label: '查看大图', value: 'preview' }
      ]},
      { name: 'linkUrl', label: '跳转链接', type: 'link', defaultValue: '', group: '交互' },
    ],
    events: [{ name: 'onClick', label: '点击事件' }],
  },

  /** 按钮组件 */
  {
    type: 'Button',
    name: '按钮',
    category: 'basic',
    icon: 'BorderOutlined',
    description: '可点击的按钮，支持多种样式',
    defaultSize: { width: 240, height: 52 },
    props: [
      { name: 'text', label: '按钮文字', type: 'string', defaultValue: '立即参与', group: '内容' },
      { name: 'type', label: '按钮类型', type: 'select', defaultValue: 'primary', group: '样式', options: [
        { label: '主要按钮', value: 'primary' }, { label: '次要按钮', value: 'default' },
        { label: '虚线按钮', value: 'dashed' }, { label: '链接按钮', value: 'link' }, { label: '文字按钮', value: 'text' }
      ]},
      { name: 'size', label: '按钮大小', type: 'select', defaultValue: 'middle', group: '样式', options: [
        { label: '大', value: 'large' }, { label: '中', value: 'middle' }, { label: '小', value: 'small' }
      ]},
      { name: 'block', label: '是否撑满', type: 'boolean', defaultValue: true, group: '样式' },
      { name: 'danger', label: '危险按钮', type: 'boolean', defaultValue: false, group: '样式' },
      { name: 'gradient', label: '渐变色', type: 'boolean', defaultValue: false, group: '样式' },
      { name: 'gradientStart', label: '渐变起始色', type: 'color', defaultValue: '#ff6b6b', group: '样式', advanced: true },
      { name: 'gradientEnd', label: '渐变结束色', type: 'color', defaultValue: '#ee5a24', group: '样式', advanced: true },
      { name: 'borderRadius', label: '圆角', type: 'number', defaultValue: 22, min: 0, max: 50, unit: 'px', group: '样式' },
      { name: 'action', label: '点击动作', type: 'select', defaultValue: 'none', group: '交互', options: [
        { label: '无', value: 'none' }, { label: '打开链接', value: 'link' }, { label: '打开弹窗', value: 'modal' },
        { label: '触发抽奖', value: 'lottery' }, { label: '提交表单', value: 'submit' }
      ]},
      { name: 'actionConfig', label: '动作配置', type: 'json', defaultValue: '{}', group: '交互', advanced: true },
    ],
    events: [{ name: 'onClick', label: '点击事件' }],
  },

  /** 分隔线 */
  {
    type: 'Divider',
    name: '分隔线',
    category: 'basic',
    icon: 'LineOutlined',
    description: '内容区域的分隔',
    defaultSize: { width: 1920, height: 24 },
    props: [
      { name: 'style', label: '线条类型', type: 'select', defaultValue: 'solid', group: '样式', options: [
        { label: '实线', value: 'solid' }, { label: '虚线', value: 'dashed' }, { label: '点线', value: 'dotted' }
      ]},
      { name: 'color', label: '颜色', type: 'color', defaultValue: '#eeeeee', group: '样式' },
      { name: 'thickness', label: '粗细', type: 'number', defaultValue: 1, min: 1, max: 10, unit: 'px', group: '样式' },
      { name: 'text', label: '中间文字', type: 'string', defaultValue: '', group: '内容' },
    ],
  },

  // ==================== 媒体组件 ====================

  /** 轮播图组件 */
  {
    type: 'Carousel',
    name: '轮播图',
    category: 'media',
    icon: 'SwapOutlined',
    description: '多张图片轮播展示',
    defaultSize: { width: 1920, height: 500 },
    props: [
      { name: 'images', label: '图片列表', type: 'imageList', defaultValue: [
        { src: '', alt: '图片1', link: '' },
        { src: '', alt: '图片2', link: '' },
      ], group: '内容', description: '每项包含 src(图片地址)、alt(描述)、link(点击跳转链接)' },
      { name: 'autoplay', label: '自动播放', type: 'boolean', defaultValue: true, group: '配置' },
      { name: 'interval', label: '切换间隔', type: 'number', defaultValue: 3000, min: 1000, max: 10000, step: 500, unit: 'ms', group: '配置' },
      { name: 'showDots', label: '显示指示器', type: 'boolean', defaultValue: true, group: '配置' },
      { name: 'showArrows', label: '显示箭头', type: 'boolean', defaultValue: false, group: '配置' },
      { name: 'effect', label: '切换效果', type: 'select', defaultValue: 'slide', group: '配置', options: [
        { label: '滑动', value: 'slide' }, { label: '淡入淡出', value: 'fade' }
      ]},
      { name: 'borderRadius', label: '圆角', type: 'number', defaultValue: 8, min: 0, max: 50, unit: 'px', group: '样式' },
    ],
  },

  /** 视频组件 */
  {
    type: 'Video',
    name: '视频',
    category: 'media',
    icon: 'PlayCircleOutlined',
    description: '播放视频内容',
    defaultSize: { width: 1920, height: 500 },
    props: [
      { name: 'src', label: '视频地址', type: 'string', defaultValue: '', placeholder: '请输入视频URL', group: '内容' },
      { name: 'poster', label: '封面图', type: 'image', defaultValue: '', group: '内容' },
      { name: 'autoplay', label: '自动播放', type: 'boolean', defaultValue: false, group: '配置' },
      { name: 'controls', label: '显示控件', type: 'boolean', defaultValue: true, group: '配置' },
      { name: 'loop', label: '循环播放', type: 'boolean', defaultValue: false, group: '配置' },
      { name: 'muted', label: '静音', type: 'boolean', defaultValue: false, group: '配置' },
    ],
  },

  // ==================== 表单组件 ====================

  /** 输入框 */
  {
    type: 'Input',
    name: '输入框',
    category: 'form',
    icon: 'EditOutlined',
    description: '用户文本输入',
    defaultSize: { width: 400, height: 48 },
    props: [
      { name: 'label', label: '标签', type: 'string', defaultValue: '', group: '内容' },
      { name: 'placeholder', label: '占位文本', type: 'string', defaultValue: '请输入', group: '内容' },
      { name: 'inputType', label: '输入类型', type: 'select', defaultValue: 'text', group: '配置', options: [
        { label: '文本', value: 'text' }, { label: '手机号', value: 'tel' }, { label: '数字', value: 'number' },
        { label: '密码', value: 'password' }, { label: '邮箱', value: 'email' }
      ]},
      { name: 'required', label: '是否必填', type: 'boolean', defaultValue: false, group: '验证' },
      { name: 'maxLength', label: '最大长度', type: 'number', defaultValue: 100, min: 1, group: '验证' },
      { name: 'fieldName', label: '字段名', type: 'string', defaultValue: '', description: '提交表单时使用的字段名', group: '数据' },
    ],
  },

  /** 下拉选择 */
  {
    type: 'Select',
    name: '下拉选择',
    category: 'form',
    icon: 'DownOutlined',
    description: '下拉选择器',
    defaultSize: { width: 400, height: 48 },
    props: [
      { name: 'label', label: '标签', type: 'string', defaultValue: '', group: '内容' },
      { name: 'placeholder', label: '占位文本', type: 'string', defaultValue: '请选择', group: '内容' },
      { name: 'options', label: '选项列表', type: 'json', defaultValue: '[]', description: 'JSON数组，如 [{"label":"选项1","value":"1"}]', group: '内容' },
      { name: 'required', label: '是否必填', type: 'boolean', defaultValue: false, group: '验证' },
      { name: 'fieldName', label: '字段名', type: 'string', defaultValue: '', group: '数据' },
    ],
  },

  /** 复选框 */
  {
    type: 'Checkbox',
    name: '复选框',
    category: 'form',
    icon: 'CheckSquareOutlined',
    description: '多选框',
    defaultSize: { width: 300, height: 36 },
    props: [
      { name: 'label', label: '标签文本', type: 'string', defaultValue: '我已阅读并同意相关协议', group: '内容' },
      { name: 'checked', label: '默认选中', type: 'boolean', defaultValue: false, group: '配置' },
      { name: 'linkText', label: '协议链接文字', type: 'string', defaultValue: '相关协议', group: '内容' },
      { name: 'linkUrl', label: '协议链接地址', type: 'link', defaultValue: '', group: '内容' },
    ],
  },

  // ==================== 营销组件 ====================

  /** 倒计时组件 */
  {
    type: 'Countdown',
    name: '倒计时',
    category: 'marketing',
    icon: 'ClockCircleOutlined',
    description: '活动倒计时展示',
    defaultSize: { width: 1920, height: 80 },
    props: [
      { name: 'title', label: '标题', type: 'string', defaultValue: '活动倒计时', group: '内容' },
      { name: 'targetTime', label: '目标时间', type: 'date', defaultValue: '', group: '配置' },
      { name: 'theme', label: '主题风格', type: 'select', defaultValue: 'dark', group: '样式', options: [
        { label: '深色', value: 'dark' }, { label: '浅色', value: 'light' }, { label: '红色', value: 'red' }, { label: '金色', value: 'gold' }
      ]},
      { name: 'showDays', label: '显示天', type: 'boolean', defaultValue: true, group: '配置' },
      { name: 'showHours', label: '显示时', type: 'boolean', defaultValue: true, group: '配置' },
      { name: 'showMinutes', label: '显示分', type: 'boolean', defaultValue: true, group: '配置' },
      { name: 'showSeconds', label: '显示秒', type: 'boolean', defaultValue: true, group: '配置' },
      { name: 'endText', label: '结束文案', type: 'string', defaultValue: '活动已结束', group: '内容' },
    ],
  },

  /** 优惠券组件 */
  {
    type: 'Coupon',
    name: '优惠券',
    category: 'marketing',
    icon: 'GiftOutlined',
    description: '优惠券展示与领取',
    defaultSize: { width: 1920, height: 120 },
    props: [
      { name: 'couponType', label: '优惠券类型', type: 'select', defaultValue: 'discount', group: '内容', options: [
        { label: '满减券', value: 'discount' }, { label: '折扣券', value: 'percent' }, { label: '无门槛券', value: 'cash' }
      ]},
      { name: 'value', label: '面值/折扣', type: 'string', defaultValue: '10', group: '内容', description: '满减券填金额，折扣券填折扣数(如8.5折填8.5)' },
      { name: 'condition', label: '使用条件', type: 'string', defaultValue: '满100可用', group: '内容' },
      { name: 'validPeriod', label: '有效期', type: 'string', defaultValue: '2026-04-01 至 2026-04-30', group: '内容' },
      { name: 'description', label: '使用说明', type: 'string', defaultValue: '仅限部分商品使用', group: '内容' },
      { name: 'total', label: '发放总量', type: 'number', defaultValue: 1000, min: 1, group: '配置' },
      { name: 'limitPerUser', label: '每人限领', type: 'number', defaultValue: 1, min: 1, group: '配置' },
      { name: 'colorScheme', label: '配色方案', type: 'select', defaultValue: 'red', group: '样式', options: [
        { label: '红色', value: 'red' }, { label: '橙色', value: 'orange' }, { label: '蓝色', value: 'blue' }, { label: '紫色', value: 'purple' }
      ]},
      { name: 'receiveBtnText', label: '领取按钮文字', type: 'string', defaultValue: '立即领取', group: '内容' },
      { name: 'receivedBtnText', label: '已领取文字', type: 'string', defaultValue: '已领取', group: '内容' },
    ],
  },

  /** 抽奖组件 */
  {
    type: 'Lottery',
    name: '抽奖转盘',
    category: 'marketing',
    icon: 'SyncOutlined',
    description: '大转盘/九宫格抽奖',
    defaultSize: { width: 1920, height: 500 },
    props: [
      { name: 'lotteryType', label: '抽奖类型', type: 'select', defaultValue: 'wheel', group: '配置', options: [
        { label: '大转盘', value: 'wheel' }, { label: '九宫格', value: 'grid' }
      ]},
      { name: 'title', label: '活动标题', type: 'string', defaultValue: '幸运大转盘', group: '内容' },
      { name: 'prizes', label: '奖品列表', type: 'json', defaultValue: JSON.stringify([
        { name: '一等奖', image: '', probability: 1, color: '#FFEAA7' },
        { name: '二等奖', image: '', probability: 5, color: '#DFE6E9' },
        { name: '三等奖', image: '', probability: 10, color: '#FFEAA7' },
        { name: '谢谢参与', image: '', probability: 84, color: '#DFE6E9' },
      ]), description: 'JSON数组，每项含 name(名称), image(图片), probability(概率), color(颜色)', group: '内容' },
      { name: 'dailyLimit', label: '每日抽奖次数', type: 'number', defaultValue: 3, min: 1, max: 100, group: '配置' },
      { name: 'totalLimit', label: '总抽奖次数', type: 'number', defaultValue: 0, min: 0, group: '配置', description: '0表示不限制' },
      { name: 'buttonText', label: '按钮文字', type: 'string', defaultValue: '开始抽奖', group: '内容' },
      { name: 'themeColor', label: '主题色', type: 'color', defaultValue: '#ff4757', group: '样式' },
    ],
  },

  /** 砸金蛋 */
  {
    type: 'SmashEgg',
    name: '砸金蛋',
    category: 'marketing',
    icon: 'ThunderboltOutlined',
    description: '砸金蛋抽奖活动',
    defaultSize: { width: 1920, height: 500 },
    props: [
      { name: 'title', label: '活动标题', type: 'string', defaultValue: '砸金蛋赢好礼', group: '内容' },
      { name: 'subtitle', label: '副标题', type: 'string', defaultValue: '点击金蛋试试手气吧！', group: '内容' },
      { name: 'prizes', label: '奖品列表', type: 'json', defaultValue: JSON.stringify([
        { name: '一等奖', image: '', probability: 1 },
        { name: '二等奖', image: '', probability: 5 },
        { name: '三等奖', image: '', probability: 10 },
        { name: '谢谢参与', image: '', probability: 84 },
      ]), description: 'JSON数组，每项含 name(名称), image(图片), probability(概率权重)', group: '内容' },
      { name: 'eggCount', label: '金蛋数量', type: 'select', defaultValue: '3', group: '配置', options: [
        { label: '3个金蛋', value: '3' }, { label: '5个金蛋', value: '5' },
      ]},
      { name: 'dailyLimit', label: '每日抽奖次数', type: 'number', defaultValue: 3, min: 1, max: 100, group: '配置' },
      { name: 'totalLimit', label: '总抽奖次数', type: 'number', defaultValue: 0, min: 0, group: '配置', description: '0表示不限制' },
      { name: 'buttonText', label: '按钮文字', type: 'string', defaultValue: '开始砸蛋', group: '内容' },
      { name: 'themeColor', label: '主题色', type: 'color', defaultValue: '#F5A623', group: '样式' },
      { name: 'bgColor', label: '背景色', type: 'color', defaultValue: '#FFF8E7', group: '样式' },
      { name: 'showParticle', label: '碎蛋粒子特效', type: 'boolean', defaultValue: true, group: '样式' },
    ],
  },

  /** 排行榜组件 */
  {
    type: 'Ranking',
    name: '排行榜',
    category: 'marketing',
    icon: 'TrophyOutlined',
    description: '活动排行榜展示',
    defaultSize: { width: 1920, height: 500 },
    props: [
      { name: 'title', label: '标题', type: 'string', defaultValue: '活动排行榜', group: '内容' },
      { name: 'dataSource', label: '数据来源', type: 'select', defaultValue: 'static', group: '配置', options: [
        { label: '静态数据', value: 'static' }, { label: 'API接口', value: 'api' }
      ]},
      { name: 'rankData', label: '排行榜数据', type: 'json', defaultValue: JSON.stringify([
        { rank: 1, name: '用户A', avatar: '', value: 9999 },
        { rank: 2, name: '用户B', avatar: '', value: 8888 },
        { rank: 3, name: '用户C', avatar: '', value: 7777 },
        { rank: 4, name: '用户D', avatar: '', value: 6666 },
        { rank: 5, name: '用户E', avatar: '', value: 5555 },
      ]), description: 'JSON数组，每项含 rank(排名), name(昵称), avatar(头像), value(数值)', group: '内容' },
      { name: 'apiUrl', label: 'API地址', type: 'string', defaultValue: '', group: '配置', advanced: true },
      { name: 'displayCount', label: '展示数量', type: 'number', defaultValue: 10, min: 3, max: 100, group: '配置' },
      { name: 'showMedal', label: '显示奖牌', type: 'boolean', defaultValue: true, group: '样式' },
      { name: 'valueUnit', label: '数值单位', type: 'string', defaultValue: '分', group: '内容' },
      { name: 'themeColor', label: '主题色', type: 'color', defaultValue: '#ff6b6b', group: '样式' },
    ],
  },

  /** 弹窗组件 */
  {
    type: 'Modal',
    name: '弹窗',
    category: 'interactive',
    icon: 'AppstoreOutlined',
    description: '活动弹窗/浮层',
    defaultSize: { width: 1920, height: 50 },
    props: [
      { name: 'trigger', label: '触发方式', type: 'select', defaultValue: 'manual', group: '配置', options: [
        { label: '手动触发', value: 'manual' }, { label: '进入页面弹出', value: 'onEnter' },
        { label: '定时弹出', value: 'timer' }, { label: '滚动触发', value: 'scroll' }
      ]},
      { name: 'title', label: '弹窗标题', type: 'string', defaultValue: '温馨提示', group: '内容' },
      { name: 'content', label: '弹窗内容', type: 'richText', defaultValue: '这里是弹窗内容', group: '内容' },
      { name: 'imageUrl', label: '弹窗图片', type: 'image', defaultValue: '', group: '内容' },
      { name: 'showClose', label: '显示关闭按钮', type: 'boolean', defaultValue: true, group: '配置' },
      { name: 'maskClosable', label: '点击遮罩关闭', type: 'boolean', defaultValue: true, group: '配置' },
      { name: 'delay', label: '延迟时间', type: 'number', defaultValue: 0, min: 0, max: 30, unit: '秒', group: '配置', description: '定时弹出时的延迟时间' },
      { name: 'buttonText', label: '按钮文字', type: 'string', defaultValue: '我知道了', group: '内容' },
    ],
  },

  // ==================== 布局组件 ====================

  /** 容器组件 */
  {
    type: 'Container',
    name: '容器',
    category: 'layout',
    icon: 'BorderOuterOutlined',
    description: '包裹其他组件的容器',
    acceptChildren: true,
    defaultSize: { width: 1920, height: 300 },
    props: [
      { name: 'layout', label: '布局方向', type: 'select', defaultValue: 'vertical', group: '布局', options: [
        { label: '垂直', value: 'vertical' }, { label: '水平', value: 'horizontal' }
      ]},
      { name: 'gap', label: '间距', type: 'number', defaultValue: 0, min: 0, max: 50, unit: 'px', group: '布局' },
      { name: 'justifyContent', label: '水平对齐', type: 'select', defaultValue: 'flex-start', group: '布局', options: [
        { label: '起始', value: 'flex-start' }, { label: '居中', value: 'center' },
        { label: '末尾', value: 'flex-end' }, { label: '两端对齐', value: 'space-between' }
      ]},
      { name: 'alignItems', label: '垂直对齐', type: 'select', defaultValue: 'stretch', group: '布局', options: [
        { label: '拉伸', value: 'stretch' }, { label: '起始', value: 'flex-start' },
        { label: '居中', value: 'center' }, { label: '末尾', value: 'flex-end' }
      ]},
      { name: 'backgroundColor', label: '背景色', type: 'color', defaultValue: 'transparent', group: '样式' },
      { name: 'padding', label: '内边距', type: 'padding', defaultValue: { top: 0, right: 0, bottom: 0, left: 0 }, group: '样式' },
      { name: 'borderRadius', label: '圆角', type: 'number', defaultValue: 0, min: 0, max: 50, unit: 'px', group: '样式' },
      { name: 'border', label: '边框', type: 'border', defaultValue: { width: 0, style: 'solid', color: '#ddd', radius: 0 }, group: '样式' },
    ],
  },

  /** 空白间距 */
  {
    type: 'Spacer',
    name: '空白间距',
    category: 'layout',
    icon: 'ColumnWidthOutlined',
    description: '添加垂直或水平间距',
    defaultSize: { width: 1920, height: 24 },
    minSize: { width: 10, height: 5 },
    props: [
      { name: 'height', label: '高度', type: 'number', defaultValue: 20, min: 5, max: 200, unit: 'px', group: '配置' },
      { name: 'backgroundColor', label: '背景色', type: 'color', defaultValue: 'transparent', group: '样式' },
    ],
  },

  /** 网格布局 */
  {
    type: 'Grid',
    name: '网格布局',
    category: 'layout',
    icon: 'AppstoreOutlined',
    description: '多列网格布局',
    acceptChildren: true,
    defaultSize: { width: 1920, height: 300 },
    props: [
      { name: 'columns', label: '列数', type: 'select', defaultValue: '2', group: '布局', options: [
        { label: '2列', value: '2' }, { label: '3列', value: '3' }, { label: '4列', value: '4' }
      ]},
      { name: 'gap', label: '间距', type: 'number', defaultValue: 10, min: 0, max: 30, unit: 'px', group: '布局' },
      { name: 'padding', label: '内边距', type: 'padding', defaultValue: { top: 10, right: 10, bottom: 10, left: 10 }, group: '样式' },
    ],
  },

  /** 选项卡 */
  {
    type: 'Tabs',
    name: '选项卡',
    category: 'layout',
    icon: 'UnorderedListOutlined',
    description: '选项卡切换内容',
    defaultSize: { width: 1920, height: 400 },
    props: [
      { name: 'items', label: '选项卡列表', type: 'json', defaultValue: JSON.stringify([
        { key: 'tab1', label: '选项1' },
        { key: 'tab2', label: '选项2' },
        { key: 'tab3', label: '选项3' },
      ]), description: 'JSON数组，每项含 key(唯一标识), label(标签名)', group: '内容' },
      { name: 'defaultActiveKey', label: '默认选中', type: 'string', defaultValue: 'tab1', group: '配置' },
      { name: 'type', label: '样式类型', type: 'select', defaultValue: 'line', group: '样式', options: [
        { label: '线条', value: 'line' }, { label: '卡片', value: 'card' }
      ]},
    ],
  },

  /** 导航栏组件 */
  {
    type: 'NavBar',
    name: '导航栏',
    category: 'basic',
    icon: 'MenuOutlined',
    description: '页面顶部导航栏',
    defaultSize: { width: 1920, height: 56 },
    props: [
      { name: 'title', label: '标题', type: 'string', defaultValue: '活动页面', group: '内容' },
      { name: 'showBack', label: '显示返回', type: 'boolean', defaultValue: true, group: '配置' },
      { name: 'showShare', label: '显示分享', type: 'boolean', defaultValue: false, group: '配置' },
      { name: 'backgroundColor', label: '背景色', type: 'color', defaultValue: '#ffffff', group: '样式' },
      { name: 'color', label: '文字颜色', type: 'color', defaultValue: '#333333', group: '样式' },
      { name: 'fixed', label: '固定顶部', type: 'boolean', defaultValue: true, group: '配置' },
    ],
  },

  /** 进度条 */
  {
    type: 'ProgressBar',
    name: '进度条',
    category: 'basic',
    icon: 'DashboardOutlined',
    description: '任务/活动进度展示',
    defaultSize: { width: 1920, height: 40 },
    props: [
      { name: 'title', label: '标题', type: 'string', defaultValue: '任务进度', group: '内容' },
      { name: 'current', label: '当前值', type: 'number', defaultValue: 60, min: 0, group: '数据' },
      { name: 'total', label: '目标值', type: 'number', defaultValue: 100, min: 1, group: '数据' },
      { name: 'color', label: '进度色', type: 'color', defaultValue: '#1890ff', group: '样式' },
      { name: 'showText', label: '显示百分比', type: 'boolean', defaultValue: true, group: '样式' },
      { name: 'strokeWidth', label: '粗细', type: 'number', defaultValue: 8, min: 2, max: 30, unit: 'px', group: '样式' },
    ],
  },

  /** 富文本/规则说明 */
  {
    type: 'RichText',
    name: '富文本',
    category: 'basic',
    icon: 'FileTextOutlined',
    description: '活动规则、说明等富文本',
    defaultSize: { width: 1920, height: 200 },
    props: [
      { name: 'title', label: '标题', type: 'string', defaultValue: '活动规则', group: '内容' },
      { name: 'content', label: '内容', type: 'richText', defaultValue: '1. 活动时间：xxxx\n2. 参与方式：xxxx\n3. 奖品说明：xxxx', group: '内容' },
      { name: 'collapsible', label: '可折叠', type: 'boolean', defaultValue: false, group: '配置' },
      { name: 'defaultExpanded', label: '默认展开', type: 'boolean', defaultValue: true, group: '配置' },
      { name: 'fontSize', label: '字体大小', type: 'number', defaultValue: 13, min: 12, max: 20, unit: 'px', group: '样式' },
      { name: 'color', label: '文字颜色', type: 'color', defaultValue: '#999999', group: '样式' },
    ],
  },
]

/** 根据 type 查找 Schema */
export function getSchemaByType(type: string): ComponentSchema | undefined {
  return componentSchemas.find(s => s.type === type)
}

/** 根据分类获取 Schema 列表 */
export function getSchemasByCategory(category: string): ComponentSchema[] {
  return componentSchemas.filter(s => s.category === category)
}

/** 获取所有分类 */
export function getCategories(): Array<{ key: string; label: string }> {
  return [
    { key: 'basic', label: '基础组件' },
    { key: 'media', label: '媒体组件' },
    { key: 'form', label: '表单组件' },
    { key: 'marketing', label: '营销组件' },
    { key: 'interactive', label: '交互组件' },
    { key: 'layout', label: '布局组件' },
  ]
}
