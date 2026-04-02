import React, { useState } from 'react'
import { Input, Collapse, Tag } from 'antd'
import {
  FontSizeOutlined, PictureOutlined, BorderOutlined, LineOutlined, MenuOutlined,
  SwapOutlined, PlayCircleOutlined, EditOutlined, DownOutlined, CheckSquareOutlined,
  ClockCircleOutlined, GiftOutlined, SyncOutlined, TrophyOutlined, AppstoreOutlined,
  BorderOuterOutlined, ColumnWidthOutlined, UnorderedListOutlined, DashboardOutlined,
  FileTextOutlined, SearchOutlined, ThunderboltOutlined,
} from '@ant-design/icons'
import { componentSchemas, getCategories } from '../../schemas/component-schemas'
import { ComponentSchema, ComponentCategory } from '../../types/schema'
import { useEditorStore } from '../../stores'
import './ComponentPanel.less'

const { Panel } = Collapse

const iconMap: Record<string, React.ReactNode> = {
  FontSizeOutlined: <FontSizeOutlined />, PictureOutlined: <PictureOutlined />,
  BorderOutlined: <BorderOutlined />, LineOutlined: <LineOutlined />,
  MenuOutlined: <MenuOutlined />, SwapOutlined: <SwapOutlined />,
  PlayCircleOutlined: <PlayCircleOutlined />, EditOutlined: <EditOutlined />,
  DownOutlined: <DownOutlined />, CheckSquareOutlined: <CheckSquareOutlined />,
  ClockCircleOutlined: <ClockCircleOutlined />, GiftOutlined: <GiftOutlined />,
  SyncOutlined: <SyncOutlined />, TrophyOutlined: <TrophyOutlined />,
  AppstoreOutlined: <AppstoreOutlined />, BorderOuterOutlined: <BorderOuterOutlined />,
  ColumnWidthOutlined: <ColumnWidthOutlined />, UnorderedListOutlined: <UnorderedListOutlined />,
  DashboardOutlined: <DashboardOutlined />, FileTextOutlined: <FileTextOutlined />,
  ThunderboltOutlined: <ThunderboltOutlined />,
}

/** 组件卡片 */
const SchemaCard: React.FC<{ schema: ComponentSchema }> = ({ schema }) => {
  const addComponent = useEditorStore(s => s.addComponent)

  const handleDragStart = (e: React.DragEvent) => {
    e.dataTransfer.setData('component-type', schema.type)
    e.dataTransfer.effectAllowed = 'copy'
  }

  return (
    <div
      className="schema-card"
      draggable
      onDragStart={handleDragStart}
      onClick={() => addComponent(schema.type)}
    >
      <div className="schema-card-icon">{iconMap[schema.icon] || <AppstoreOutlined />}</div>
      <div className="schema-card-info">
        <div className="schema-card-name">{schema.name}</div>
        <div className="schema-card-desc">{schema.description}</div>
      </div>
    </div>
  )
}

/** 组件面板 - 左侧 */
const ComponentPanel: React.FC = () => {
  const [search, setSearch] = useState('')
  const categories = getCategories()

  const filteredSchemas = search
    ? componentSchemas.filter(s =>
        s.name.includes(search) || s.description.includes(search) || s.type.toLowerCase().includes(search.toLowerCase())
      )
    : componentSchemas

  return (
    <div className="component-panel">
      <div className="panel-header">
        <span className="panel-title">组件库</span>
        <Tag color="blue">{componentSchemas.length} 个组件</Tag>
      </div>
      <div className="panel-search">
        <Input
          placeholder="搜索组件..."
          prefix={<SearchOutlined />}
          value={search}
          onChange={e => setSearch(e.target.value)}
          allowClear
          size="small"
        />
      </div>
      <div className="panel-body">
        <Collapse
          defaultActiveKey={categories.map(c => c.key)}
          ghost
          expandIconPosition="start"
          size="small"
        >
          {categories.map(cat => {
            const schemas = filteredSchemas.filter(s => s.category === cat.key)
            if (schemas.length === 0) return null
            return (
              <Panel
                header={
                  <span className="category-header">
                    {cat.label}
                    <Tag className="category-count" color="default">{schemas.length}</Tag>
                  </span>
                }
                key={cat.key}
              >
                <div className="schema-list">
                  {schemas.map(schema => (
                    <SchemaCard key={schema.type} schema={schema} />
                  ))}
                </div>
              </Panel>
            )
          })}
        </Collapse>
      </div>
    </div>
  )
}

export default ComponentPanel
