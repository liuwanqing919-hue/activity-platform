import React from 'react'
import { ConfigProvider, theme } from 'antd'
import zhCN from 'antd/locale/zh_CN'
import { useEditorStore, useActivityStore } from './stores'
import { Activity } from './types/schema'
import ActivityList from './pages/ActivityList'
import EditorToolbar from './components/editor/EditorToolbar'
import ComponentPanel from './components/editor/ComponentPanel'
import Canvas from './components/editor/Canvas'
import PropsPanel from './components/editor/PropsPanel'
import PreviewPage from './components/preview/PreviewPage'
import './App.less'

type AppView = 'list' | 'editor' | 'preview'

/** 错误边界 - 捕获并展示 React 渲染错误 */
class ErrorBoundary extends React.Component<{ children: React.ReactNode }, { error: Error | null }> {
  state = { error: null }
  static getDerivedStateFromError(error: Error) {
    return { error }
  }
  render() {
    if (this.state.error) {
      return (
        <div style={{
          position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
          background: '#fff', display: 'flex', flexDirection: 'column',
          alignItems: 'center', justifyContent: 'center', padding: 40,
          fontFamily: 'monospace', zIndex: 99999,
        }}>
          <h2 style={{ color: '#ff4d4f' }}>React 渲染错误</h2>
          <pre style={{
            background: '#f5f5f5', padding: 16, borderRadius: 8,
            maxWidth: 800, maxHeight: 400, overflow: 'auto',
            fontSize: 13, border: '1px solid #d9d9d9', whiteSpace: 'pre-wrap',
          }}>{this.state.error.message}\n\n{this.state.error.stack}</pre>
          <button
            style={{ marginTop: 16, padding: '8px 24px', background: '#1890ff', color: '#fff', border: 'none', borderRadius: 4, cursor: 'pointer', fontSize: 14 }}
            onClick={() => this.setState({ error: null })}
          >重试</button>
        </div>
      )
    }
    return this.props.children
  }
}

const App: React.FC = () => {
  const [view, setView] = React.useState<AppView>('list')
  const { components, setComponents, setSelectedId, mode, undo, redo } = useEditorStore()
  const { currentActivity, setCurrentActivity, updateActivity, loadActivities } = useActivityStore()

  // 初始化加载活动数据
  React.useEffect(() => {
    loadActivities()
  }, [])

  // 快捷键
  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (view !== 'editor') return
      // Ctrl+Z 撤销
      if ((e.metaKey || e.ctrlKey) && e.key === 'z' && !e.shiftKey) { e.preventDefault(); undo() }
      // Ctrl+Y / Ctrl+Shift+Z 重做
      if ((e.metaKey || e.ctrlKey) && (e.key === 'y' || (e.key === 'z' && e.shiftKey))) { e.preventDefault(); redo() }
      // Delete / Backspace 删除选中组件
      if ((e.key === 'Delete' || e.key === 'Backspace') && !e.target['closest']('input, textarea')) {
        const { selectedId, removeComponent } = useEditorStore.getState()
        if (selectedId) { e.preventDefault(); removeComponent(selectedId) }
      }
      // Escape 取消选中
      if (e.key === 'Escape') { setSelectedId(null) }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [view])

  // 编辑活动
  const handleEdit = React.useCallback((activity: Activity) => {
    setCurrentActivity(activity)
    setComponents(activity.pages[0]?.components || [])
    setView('editor')
  }, [])

  // 保存活动
  const handleSave = React.useCallback(() => {
    if (!currentActivity) return
    const updatedPages = [...(currentActivity.pages || [])]
    if (updatedPages.length > 0) {
      updatedPages[0] = { ...updatedPages[0], components: JSON.parse(JSON.stringify(components)) }
    }
    updateActivity(currentActivity.id, { pages: updatedPages, version: (currentActivity.version || 0) + 1 })
  }, [currentActivity, components])

  // 返回列表
  const handleBack = React.useCallback(() => {
    handleSave()
    setView('list')
    setSelectedId(null)
  }, [handleSave])

  // 列表视图
  if (view === 'list') {
    return (
      <ErrorBoundary>
        <ConfigProvider locale={zhCN} theme={{ algorithm: theme.defaultAlgorithm, token: { colorPrimary: '#ff4757' } }}>
          <div className="app-container">
            <ActivityList onEdit={handleEdit} />
          </div>
        </ConfigProvider>
      </ErrorBoundary>
    )
  }

  // 预览视图
  if (view === 'preview') {
    return (
      <ErrorBoundary>
        <ConfigProvider locale={zhCN}>
          <PreviewPage onBack={() => setView('editor')} />
        </ConfigProvider>
      </ErrorBoundary>
    )
  }

  // 编辑器视图
  return (
    <ErrorBoundary>
      <ConfigProvider locale={zhCN} theme={{ algorithm: theme.defaultAlgorithm, token: { colorPrimary: '#ff4757' } }}>
        <div className="app-container">
          <EditorToolbar
            onSave={handleSave}
            onPreview={() => setView('preview')}
            onBack={handleBack}
          />
          <div className="editor-layout">
            {mode !== 'preview' && <ComponentPanel />}
            <Canvas />
            {mode !== 'preview' && <PropsPanel />}
          </div>
        </div>
      </ConfigProvider>
    </ErrorBoundary>
  )
}

export default App
