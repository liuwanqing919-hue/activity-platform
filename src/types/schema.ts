/**
 * 组件化活动平台 - 核心类型定义
 * Schema-Driven 架构：所有组件通过 JSON Schema 描述，运行时动态渲染
 */

// ===================== 属性定义 =====================

/** 属性类型 */
export type PropType =
  | 'string' | 'number' | 'boolean'
  | 'color' | 'image' | 'imageList' | 'icon'
  | 'select' | 'multiSelect'
  | 'range' | 'slider'
  | 'json' | 'array'
  | 'date' | 'dateRange'
  | 'richText' | 'link'
  | 'size' // { width, height }
  | 'padding' // { top, right, bottom, left }
  | 'border' // { width, style, color, radius }

/** 单个属性定义 */
export interface PropDefinition {
  /** 属性名（英文，对应组件 props） */
  name: string
  /** 显示标签（中文） */
  label: string
  /** 属性类型 */
  type: PropType
  /** 默认值 */
  defaultValue: any
  /** 是否必填 */
  required?: boolean
  /** 选项列表（select / multiSelect 类型使用） */
  options?: Array<{ label: string; value: any }>
  /** 最小值（number / range / slider） */
  min?: number
  /** 最大值（number / range / slider） */
  max?: number
  /** 步长（number / range / slider） */
  step?: number
  /** 单位 */
  unit?: string
  /** 占位提示 */
  placeholder?: string
  /** 描述说明 */
  description?: string
  /** 分组名（用于属性面板分组显示） */
  group?: string
  /** 是否高级属性（折叠显示） */
  advanced?: boolean
}

/** 组件事件定义 */
export interface EventDefinition {
  /** 事件名 */
  name: string
  /** 事件描述 */
  label: string
  /** 事件参数 */
  params?: Array<{ name: string; type: string; label: string }>
}

// ===================== 组件 Schema =====================

/** 组件分类 */
export type ComponentCategory =
  | 'basic'       // 基础组件：文本、图片、按钮
  | 'media'       // 媒体组件：轮播图、视频
  | 'form'        // 表单组件：输入框、选择器
  | 'interactive' // 交互组件：弹窗、抽奖
  | 'marketing'   // 营销组件：优惠券、倒计时、排行榜
  | 'layout'      // 布局组件：容器、网格

/** 组件Schema定义 - 每个可拖拽组件的元数据描述 */
export interface ComponentSchema {
  /** 组件唯一标识 */
  type: string
  /** 显示名称 */
  name: string
  /** 组件分类 */
  category: ComponentCategory
  /** 组件图标（Ant Design icon name） */
  icon: string
  /** 组件描述 */
  description: string
  /** 组件缩略图 */
  thumbnail?: string
  /** 属性定义列表 */
  props: PropDefinition[]
  /** 事件定义 */
  events?: EventDefinition[]
  /** 是否支持子组件 */
  acceptChildren?: boolean
  /** 组件默认尺寸 */
  defaultSize?: { width: number; height: number }
  /** 组件最小尺寸 */
  minSize?: { width: number; height: number }
  /** 组件最大尺寸 */
  maxSize?: { width: number; height: number }
}

// ===================== 页面 & 活动模型 =====================

/** 组件实例 - Schema 的实例化，包含具体属性值 */
export interface ComponentInstance {
  /** 实例唯一ID */
  id: string
  /** 组件类型（对应 ComponentSchema.type） */
  type: string
  /** 属性值（key-value 映射） */
  props: Record<string, any>
  /** 样式覆盖 */
  style?: React.CSSProperties
  /** 子组件 */
  children?: ComponentInstance[]
  /** 是否锁定（编辑器中不可拖拽/删除） */
  locked?: boolean
  /** 是否可见 */
  visible?: boolean
  /** 组件别名（用于事件引用） */
  alias?: string
}

/** 页面配置 */
export interface PageConfig {
  /** 页面ID */
  id: string
  /** 页面名称 */
  name: string
  /** 页面路径 */
  path: string
  /** 页面组件树 */
  components: ComponentInstance[]
  /** 页面级样式 */
  pageStyle?: {
    backgroundColor?: string
    backgroundImage?: string
    padding?: string
  }
}

/** 活动状态 */
export type ActivityStatus = 'draft' | 'published' | 'offline' | 'archived'

/** 活动模型 */
export interface Activity {
  /** 活动ID */
  id: string
  /** 活动名称 */
  name: string
  /** 活动描述 */
  description?: string
  /** 活动封面图 */
  coverImage?: string
  /** 活动状态 */
  status: ActivityStatus
  /** 活动时间范围 */
  startTime: string
  endTime: string
  /** 活动页面列表 */
  pages: PageConfig[]
  /** 活动全局配置 */
  globalConfig?: {
    theme?: {
      primaryColor?: string
      fontSize?: number
    }
    share?: {
      title?: string
      description?: string
      imageUrl?: string
    }
    rules?: string[]
  }
  /** 创建时间 */
  createdAt: string
  /** 更新时间 */
  updatedAt: string
  /** 创建人 */
  createdBy?: string
  /** 版本号 */
  version?: number
}

/** 活动模板 */
export interface ActivityTemplate {
  id: string
  name: string
  description: string
  thumbnail: string
  category: string
  /** 模板中包含的默认页面配置 */
  pages: PageConfig[]
  /** 模板全局配置 */
  globalConfig?: Activity['globalConfig']
  tags?: string[]
  usageCount?: number
  createdAt: string
}

// ===================== 编辑器状态 =====================

/** 编辑器模式 */
export type EditorMode = 'edit' | 'preview' | 'code'

/** 画布设备类型 */
export type DeviceType = 'mobile' | 'tablet' | 'desktop'

/** 拖拽项 */
export interface DragItem {
  type: 'schema' | 'instance'
  /** schema.type 或 instance.id */
  id: string
  /** 组件 schema 数据（从左侧面板拖入时） */
  schema?: ComponentSchema
  /** 组件实例（从画布拖拽排序时） */
  instance?: ComponentInstance
}
