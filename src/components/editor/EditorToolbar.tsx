import React from 'react'
import { Button, Space, Tooltip, Select, Tag, Dropdown, message } from 'antd'
import {
  UndoOutlined, RedoOutlined, DeleteOutlined, SaveOutlined,
  EyeOutlined, EditOutlined, CodeOutlined, MobileOutlined,
  TabletOutlined, DesktopOutlined, ClearOutlined, CopyOutlined,
  FullscreenOutlined, FullscreenExitOutlined,
} from '@ant-design/icons'
import { useEditorStore, useActivityStore } from '../../stores'
import { EditorMode, DeviceType, ActivityStatus } from '../../types/schema'
import './EditorToolbar.less'

const EditorToolbar: React.FC<{ onSave?: () => void; onPreview?: () => void; onBack?: () => void }> = ({
  onSave, onPreview, onBack,
}) => {
  const {
    mode, setMode, deviceType, setDeviceType,
    undo, redo, canUndo, canRedo,
    components, clearComponents, exportJSON, importJSON,
  } = useEditorStore()
  const { currentActivity, updateActivityStatus } = useActivityStore()

  const handleSave = () => {
    if (onSave) onSave()
    message.success('活动已保存')
  }

  const handlePreview = () => {
    if (onPreview) onPreview()
  }

  const handlePublish = () => {
    if (!currentActivity) return
    updateActivityStatus(currentActivity.id, 'published')
    message.success('活动已发布')
  }

  const handleCopyJSON = () => {
    const json = exportJSON()
    navigator.clipboard?.writeText(json)
    message.success('JSON 已复制到剪贴板')
  }

  const handleClear = () => {
    if (components.length === 0) return
    clearComponents()
    message.info('画布已清空')
  }

  return (
    <div className="editor-toolbar">
      <div className="toolbar-left">
        {onBack && (
          <Tooltip title="返回列表">
            <Button type="text" icon={<span>←</span>} onClick={onBack} />
          </Tooltip>
        )}
        <span className="activity-name">{currentActivity?.name || '未命名活动'}</span>
        {currentActivity && (
          <Tag color={
            currentActivity.status === 'draft' ? 'default' :
            currentActivity.status === 'published' ? 'green' : 'orange'
          }>
            {currentActivity.status === 'draft' ? '草稿' :
             currentActivity.status === 'published' ? '已发布' : '已下线'}
          </Tag>
        )}
      </div>

      <div className="toolbar-center">
        <Space size={2}>
          <Tooltip title="撤销 (Ctrl+Z)">
            <Button type="text" size="small" icon={<UndoOutlined />} onClick={undo} disabled={!canUndo()} />
          </Tooltip>
          <Tooltip title="重做 (Ctrl+Y)">
            <Button type="text" size="small" icon={<RedoOutlined />} onClick={redo} disabled={!canRedo()} />
          </Tooltip>
        </Space>

        <div className="toolbar-divider" />

        {/* 编辑模式切换 */}
        <Space size={0} className="mode-switch">
          <Tooltip title="编辑模式">
            <Button
              type={mode === 'edit' ? 'primary' : 'text'}
              size="small"
              icon={<EditOutlined />}
              onClick={() => setMode('edit')}
            />
          </Tooltip>
          <Tooltip title="预览模式">
            <Button
              type={mode === 'preview' ? 'primary' : 'text'}
              size="small"
              icon={<EyeOutlined />}
              onClick={() => setMode('preview')}
            />
          </Tooltip>
          <Tooltip title="JSON 模式">
            <Button
              type={mode === 'code' ? 'primary' : 'text'}
              size="small"
              icon={<CodeOutlined />}
              onClick={() => setMode('code')}
            />
          </Tooltip>
        </Space>

        <div className="toolbar-divider" />

        {/* 设备切换 */}
        <Space size={0} className="device-switch">
          <Tooltip title="手机端 (375px)">
            <Button
              type={deviceType === 'mobile' ? 'primary' : 'text'}
              size="small"
              icon={<MobileOutlined />}
              onClick={() => setDeviceType('mobile')}
            />
          </Tooltip>
          <Tooltip title="平板端 (768px)">
            <Button
              type={deviceType === 'tablet' ? 'primary' : 'text'}
              size="small"
              icon={<TabletOutlined />}
              onClick={() => setDeviceType('tablet')}
            />
          </Tooltip>
          <Tooltip title="PC桌面端 (1920×1440 4:3)">
            <Button
              type={deviceType === 'desktop' ? 'primary' : 'text'}
              size="small"
              icon={<DesktopOutlined />}
              onClick={() => setDeviceType('desktop')}
            />
          </Tooltip>
        </Space>
      </div>

      <div className="toolbar-right">
        <Space>
          <Tooltip title="复制JSON">
            <Button type="text" size="small" icon={<CopyOutlined />} onClick={handleCopyJSON} />
          </Tooltip>
          <Tooltip title="清空画布">
            <Button type="text" size="small" icon={<ClearOutlined />} onClick={handleClear} disabled={components.length === 0} />
          </Tooltip>
          <Button type="default" size="small" icon={<SaveOutlined />} onClick={handleSave}>保存</Button>
          {currentActivity?.status === 'draft' && (
            <Button type="primary" size="small" onClick={handlePublish}>发布</Button>
          )}
        </Space>
      </div>
    </div>
  )
}

export default EditorToolbar
