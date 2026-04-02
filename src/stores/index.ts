import { create } from 'zustand'
import { v4 as uuidv4 } from 'uuid'
import {
  ComponentInstance, ComponentSchema, Activity,
  PageConfig, ActivityStatus, EditorMode, DeviceType, DragItem,
} from '../types/schema'
import { getSchemaByType } from '../schemas/component-schemas'

// ===================== 编辑器 Store =====================

interface EditorState {
  // 编辑器模式
  mode: EditorMode
  setMode: (mode: EditorMode) => void

  // 设备类型
  deviceType: DeviceType
  setDeviceType: (type: DeviceType) => void

  // 画布中的组件列表
  components: ComponentInstance[]
  setComponents: (components: ComponentInstance[]) => void

  // 选中的组件ID
  selectedId: string | null
  setSelectedId: (id: string | null) => void
  selectedComponent: () => ComponentInstance | undefined

  // 悬浮的组件ID
  hoveredId: string | null
  setHoveredId: (id: string | null) => void

  // 拖拽状态
  dragItem: DragItem | null
  setDragItem: (item: DragItem | null) => void

  // ===== 组件操作 =====
  addComponent: (type: string, index?: number) => ComponentInstance | null
  removeComponent: (id: string) => void
  moveComponent: (fromIndex: number, toIndex: number) => void
  duplicateComponent: (id: string) => void
  updateComponentProps: (id: string, props: Record<string, any>) => void
  updateComponentStyle: (id: string, style: React.CSSProperties) => void
  clearComponents: () => void

  // ===== 撤销/重做 =====
  history: ComponentInstance[][]
  historyIndex: number
  pushHistory: () => void
  undo: () => void
  redo: () => void
  canUndo: () => boolean
  canRedo: () => boolean

  // ===== JSON 导入导出 =====
  exportJSON: () => string
  importJSON: (json: string) => boolean
}

export const useEditorStore = create<EditorState>((set, get) => ({
  mode: 'edit',
  setMode: (mode) => set({ mode }),

  deviceType: 'desktop',
  setDeviceType: (type) => set({ deviceType: type }),

  components: [],
  setComponents: (components) => {
    get().pushHistory()
    set({ components })
  },

  selectedId: null,
  setSelectedId: (id) => set({ selectedId: id }),

  hoveredId: null,
  setHoveredId: (id) => set({ hoveredId: id }),

  dragItem: null,
  setDragItem: (item) => set({ dragItem: item }),

  // 获取选中的组件实例
  selectedComponent: () => {
    const { components, selectedId } = get()
    if (!selectedId) return undefined
    return components.find(c => c.id === selectedId)
  },

  // 添加组件
  addComponent: (type, index) => {
    const schema = getSchemaByType(type)
    if (!schema) return null

    const defaultProps: Record<string, any> = {}
    schema.props.forEach(p => {
      defaultProps[p.name] = p.defaultValue
    })

    const instance: ComponentInstance = {
      id: uuidv4(),
      type,
      props: defaultProps,
      style: {
        width: schema.defaultSize?.width || '100%',
        height: schema.defaultSize?.height || 'auto',
      },
    }

    get().pushHistory()

    set((state) => {
      const newComponents = [...state.components]
      if (index !== undefined && index >= 0) {
        newComponents.splice(index, 0, instance)
      } else {
        newComponents.push(instance)
      }
      return { components: newComponents, selectedId: instance.id }
    })

    return instance
  },

  // 删除组件
  removeComponent: (id) => {
    get().pushHistory()
    set((state) => ({
      components: state.components.filter(c => c.id !== id),
      selectedId: state.selectedId === id ? null : state.selectedId,
    }))
  },

  // 移动组件
  moveComponent: (fromIndex, toIndex) => {
    const { components } = get()
    if (fromIndex === toIndex) return
    get().pushHistory()
    const newComponents = [...components]
    const [moved] = newComponents.splice(fromIndex, 1)
    newComponents.splice(toIndex, 0, moved)
    set({ components: newComponents })
  },

  // 复制组件
  duplicateComponent: (id) => {
    const { components } = get()
    const index = components.findIndex(c => c.id === id)
    if (index === -1) return

    const source = components[index]
    const newInstance: ComponentInstance = {
      ...JSON.parse(JSON.stringify(source)),
      id: uuidv4(),
    }

    get().pushHistory()
    const newComponents = [...components]
    newComponents.splice(index + 1, 0, newInstance)
    set({ components: newComponents, selectedId: newInstance.id })
  },

  // 更新组件属性
  updateComponentProps: (id, props) => {
    set((state) => ({
      components: state.components.map(c =>
        c.id === id ? { ...c, props: { ...c.props, ...props } } : c
      ),
    }))
  },

  // 更新组件样式
  updateComponentStyle: (id, style) => {
    set((state) => ({
      components: state.components.map(c =>
        c.id === id ? { ...c, style: { ...c.style, ...style } } : c
      ),
    }))
  },

  // 清空组件
  clearComponents: () => {
    get().pushHistory()
    set({ components: [], selectedId: null })
  },

  // ===== 历史记录 =====
  history: [[]],
  historyIndex: 0,

  pushHistory: () => {
    const { components, history, historyIndex } = get()
    const newHistory = history.slice(0, historyIndex + 1)
    newHistory.push(JSON.parse(JSON.stringify(components)))
    // 最多保留 50 步
    if (newHistory.length > 50) newHistory.shift()
    set({ history: newHistory, historyIndex: newHistory.length - 1 })
  },

  undo: () => {
    const { historyIndex, history } = get()
    if (historyIndex <= 0) return
    const newIndex = historyIndex - 1
    set({
      historyIndex: newIndex,
      components: JSON.parse(JSON.stringify(history[newIndex])),
      selectedId: null,
    })
  },

  redo: () => {
    const { historyIndex, history } = get()
    if (historyIndex >= history.length - 1) return
    const newIndex = historyIndex + 1
    set({
      historyIndex: newIndex,
      components: JSON.parse(JSON.stringify(history[newIndex])),
      selectedId: null,
    })
  },

  canUndo: () => get().historyIndex > 0,
  canRedo: () => get().historyIndex < get().history.length - 1,

  // 导出 JSON
  exportJSON: () => {
    const { components } = get()
    return JSON.stringify(components, null, 2)
  },

  // 导入 JSON
  importJSON: (json) => {
    try {
      const data = JSON.parse(json)
      if (!Array.isArray(data)) return false
      get().pushHistory()
      set({ components: data, selectedId: null })
      return true
    } catch {
      return false
    }
  },
}))

// ===================== 活动管理 Store =====================

interface ActivityState {
  activities: Activity[]
  currentActivity: Activity | null

  loadActivities: () => void
  saveActivities: () => void

  createActivity: (name: string, description?: string) => Activity
  setCurrentActivity: (activity: Activity | null) => void
  updateActivity: (id: string, updates: Partial<Activity>) => void
  updateActivityStatus: (id: string, status: ActivityStatus) => void
  deleteActivity: (id: string) => void
  duplicateActivity: (id: string) => Activity | null
}

export const useActivityStore = create<ActivityState>((set, get) => ({
  activities: [],
  currentActivity: null,

  loadActivities: () => {
    try {
      const data = localStorage.getItem('activity-platform-activities')
      if (data) {
        const activities = JSON.parse(data)
        set({ activities })
      }
    } catch (e) {
      console.error('Failed to load activities:', e)
    }
  },

  saveActivities: () => {
    const { activities } = get()
    localStorage.setItem('activity-platform-activities', JSON.stringify(activities))
  },

  createActivity: (name, description) => {
    const activity: Activity = {
      id: uuidv4(),
      name,
      description,
      status: 'draft',
      startTime: new Date().toISOString(),
      endTime: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
      pages: [{
        id: uuidv4(),
        name: '默认页面',
        path: '/',
        components: [],
      }],
      globalConfig: {
        theme: { primaryColor: '#ff4757' },
        share: { title: name, description: '快来参与活动吧！' },
        rules: [],
      },
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      version: 1,
    }
    set((state) => {
      const newActivities = [activity, ...state.activities]
      localStorage.setItem('activity-platform-activities', JSON.stringify(newActivities))
      return { activities: newActivities }
    })
    return activity
  },

  setCurrentActivity: (activity) => set({ currentActivity: activity }),

  updateActivity: (id, updates) => {
    set((state) => {
      const newActivities = state.activities.map(a =>
        a.id === id ? { ...a, ...updates, updatedAt: new Date().toISOString() } : a
      )
      localStorage.setItem('activity-platform-activities', JSON.stringify(newActivities))
      const current = state.currentActivity?.id === id
        ? { ...state.currentActivity, ...updates, updatedAt: new Date().toISOString() } as Activity
        : state.currentActivity
      return { activities: newActivities, currentActivity: current }
    })
  },

  updateActivityStatus: (id, status) => {
    get().updateActivity(id, { status })
  },

  deleteActivity: (id) => {
    set((state) => {
      const newActivities = state.activities.filter(a => a.id !== id)
      localStorage.setItem('activity-platform-activities', JSON.stringify(newActivities))
      return {
        activities: newActivities,
        currentActivity: state.currentActivity?.id === id ? null : state.currentActivity,
      }
    })
  },

  duplicateActivity: (id) => {
    const source = get().activities.find(a => a.id === id)
    if (!source) return null
    const newActivity: Activity = {
      ...JSON.parse(JSON.stringify(source)),
      id: uuidv4(),
      name: `${source.name} (副本)`,
      status: 'draft',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      version: 1,
    }
    set((state) => {
      const newActivities = [newActivity, ...state.activities]
      localStorage.setItem('activity-platform-activities', JSON.stringify(newActivities))
      return { activities: newActivities }
    })
    return newActivity
  },
}))
