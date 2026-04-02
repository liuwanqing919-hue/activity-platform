import React, { useCallback } from 'react'
import { useEditorStore } from '../../stores'
import { renderWidget } from '../widgets'
import { ComponentInstance } from '../../types/schema'
import { getSchemaByType } from '../../schemas/component-schemas'
import { Empty, Tooltip, Button } from 'antd'
import {
  DeleteOutlined, CopyOutlined, LockOutlined,
  ArrowUpOutlined, ArrowDownOutlined,
} from '@ant-design/icons'
import './Canvas.less'

/** 单个组件包裹器（编辑模式下的交互层） */
const ComponentWrapper: React.FC<{
  instance: ComponentInstance
  index: number
}> = ({ instance, index }) => {
  const {
    selectedId, setSelectedId, hoveredId, setHoveredId,
    removeComponent, duplicateComponent, moveComponent,
    components,
  } = useEditorStore()

  const isSelected = selectedId === instance.id
  const isHovered = hoveredId === instance.id
  const schema = getSchemaByType(instance.type)

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation()
    setSelectedId(instance.id)
  }

  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation()
    removeComponent(instance.id)
  }

  const handleDuplicate = (e: React.MouseEvent) => {
    e.stopPropagation()
    duplicateComponent(instance.id)
  }

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    e.dataTransfer.dropEffect = 'move'
    setHoveredId(instance.id)
  }

  const handleDragLeave = () => {
    setHoveredId(null)
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setHoveredId(null)

    // 从组件面板拖入新组件
    const componentType = e.dataTransfer.getData('component-type')
    if (componentType) {
      const addComponent = useEditorStore.getState().addComponent
      addComponent(componentType, index)
      return
    }

    // 画布内拖拽排序
    const sourceId = e.dataTransfer.getData('component-id')
    if (sourceId && sourceId !== instance.id) {
      const sourceIndex = components.findIndex(c => c.id === sourceId)
      if (sourceIndex !== -1) {
        moveComponent(sourceIndex, index)
      }
    }
  }

  return (
    <div
      className={`component-wrapper ${isSelected ? 'selected' : ''} ${isHovered ? 'hovered' : ''}`}
      onClick={handleClick}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >
      {/* 选中时的操作栏 */}
      {isSelected && (
        <div className="component-toolbar">
          <Tooltip title="上移"><Button size="small" type="text" icon={<ArrowUpOutlined />}
            onClick={(e) => { e.stopPropagation(); if (index > 0) moveComponent(index, index - 1) }}
            disabled={index <= 0} /></Tooltip>
          <Tooltip title="下移"><Button size="small" type="text" icon={<ArrowDownOutlined />}
            onClick={(e) => { e.stopPropagation(); if (index < components.length - 1) moveComponent(index, index + 1) }}
            disabled={index >= components.length - 1} /></Tooltip>
          <Tooltip title="复制"><Button size="small" type="text" icon={<CopyOutlined />}
            onClick={handleDuplicate} /></Tooltip>
          <Tooltip title="删除"><Button size="small" type="text" danger icon={<DeleteOutlined />}
            onClick={handleDelete} /></Tooltip>
        </div>
      )}

      {/* 组件类型标签 */}
      {isSelected && (
        <div className="component-tag">{schema?.name || instance.type}</div>
      )}

      {/* 组件渲染 */}
      <div className="component-content" style={instance.style}>
        {renderWidget(instance, true)}
      </div>
    </div>
  )
}

/** 画布 - 中间编辑区域 */
const Canvas: React.FC = () => {
  const { components, selectedId, setSelectedId, mode, deviceType, clearComponents } = useEditorStore()

  // 画布背景点击 → 取消选中
  const handleCanvasClick = () => {
    setSelectedId(null)
  }

  // 画布拖拽放置（拖到最后）
  const handleCanvasDrop = (e: React.DragEvent) => {
    e.preventDefault()
    const componentType = e.dataTransfer.getData('component-type')
    if (componentType) {
      useEditorStore.getState().addComponent(componentType)
    }
  }

  const handleCanvasDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    e.dataTransfer.dropEffect = 'copy'
  }

  // 画布内拖拽开始
  const handleComponentDragStart = (e: React.DragEvent, id: string) => {
    e.dataTransfer.setData('component-id', id)
    e.dataTransfer.effectAllowed = 'move'
  }

  const deviceWidths: Record<string, number> = {
    mobile: 375,
    tablet: 768,
    desktop: 1920,
  }

  const deviceHeights: Record<string, number> = {
    mobile: 667,
    tablet: 600,
    desktop: 1440,
  }

  return (
    <div className="canvas-container" onClick={handleCanvasClick}>
      <div
        className="canvas-frame"
        style={{
          width: deviceWidths[deviceType],
          height: deviceHeights[deviceType],
        }}
      >
        <div
          className="canvas-content"
          onDrop={handleCanvasDrop}
          onDragOver={handleCanvasDragOver}
        >
          {components.length === 0 ? (
            <div className="canvas-empty">
              <Empty
                description={
                  <span>
                    从左侧拖拽组件到此处<br />
                    <span style={{ fontSize: 12, color: '#bbb' }}>或点击左侧组件卡片添加</span>
                  </span>
                }
                image={Empty.PRESENTED_IMAGE_SIMPLE}
              />
            </div>
          ) : (
            components.map((instance, index) => (
              <div
                key={instance.id}
                draggable={mode === 'edit'}
                onDragStart={(e) => handleComponentDragStart(e, instance.id)}
              >
                <ComponentWrapper instance={instance} index={index} />
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  )
}

export default Canvas
