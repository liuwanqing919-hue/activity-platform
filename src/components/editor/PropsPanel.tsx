import React, { useState, useMemo, useRef } from 'react'
import {
  Input, InputNumber, Select, Switch, Slider, ColorPicker, Collapse, Empty,
  Button, Space, Tooltip, Tabs, Divider, Upload,
} from 'antd'
import {
  DeleteOutlined, CopyOutlined, LockOutlined, UnlockOutlined,
  EyeOutlined, EyeInvisibleOutlined, ArrowUpOutlined, ArrowDownOutlined,
  CodeOutlined, PlusOutlined, UploadOutlined, PictureOutlined,
} from '@ant-design/icons'
import { getSchemaByType } from '../../schemas/component-schemas'
import { useEditorStore } from '../../stores'
import { PropDefinition } from '../../types/schema'
import './PropsPanel.less'

const { TextArea } = Input
const { Panel } = Collapse

/** 图片上传编辑器 - 支持 URL 输入 + 本地上传 + 预览 */
const ImageUploader: React.FC<{
  value: string
  onChange: (value: string) => void
  placeholder?: string
}> = ({ value, onChange, placeholder }) => {
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    // 校验文件类型和大小
    if (!file.type.startsWith('image/')) return
    if (file.size > 5 * 1024 * 1024) {
      message.warning('图片大小不能超过 5MB')
      return
    }
    const reader = new FileReader()
    reader.onload = (ev) => {
      const base64 = ev.target?.result as string
      onChange(base64)
    }
    reader.readAsDataURL(file)
    // 重置 input，允许重复选择同一文件
    e.target.value = ''
  }

  const handlePaste = (e: React.ClipboardEvent) => {
    const items = e.clipboardData?.items
    if (!items) return
    for (let i = 0; i < items.length; i++) {
      const item = items[i]
      if (item.type.startsWith('image/')) {
        e.preventDefault()
        const file = item.getAsFile()
        if (file) {
          const reader = new FileReader()
          reader.onload = (ev) => onChange(ev.target?.result as string)
          reader.readAsDataURL(file)
        }
        return
      }
    }
  }

  return (
    <div className="image-uploader">
      {value ? (
        <div className="image-uploader-preview">
          <div className="image-uploader-img-wrap">
            <img src={value} alt="" className="image-uploader-img" onError={(e) => {
              (e.target as HTMLImageElement).style.display = 'none'
            }} />
            <div className="image-uploader-overlay">
              <Tooltip title="重新上传">
                <Button type="text" size="small" icon={<UploadOutlined />}
                  style={{ color: '#fff' }} onClick={() => fileInputRef.current?.click()} />
              </Tooltip>
              <Tooltip title="删除图片">
                <Button type="text" size="small" icon={<DeleteOutlined />}
                  style={{ color: '#fff' }} onClick={() => onChange('')} />
              </Tooltip>
            </div>
          </div>
          <Input
            value={value}
            onChange={e => onChange(e.target.value)}
            size="small"
            placeholder={placeholder || '图片地址'}
            onPaste={handlePaste}
            style={{ marginTop: 6, fontSize: 11 }}
          />
        </div>
      ) : (
        <div className="image-uploader-empty" onClick={() => fileInputRef.current?.click()}>
          <PlusOutlined style={{ fontSize: 20, color: '#999' }} />
          <span style={{ fontSize: 12, color: '#bbb', marginTop: 4 }}>点击或拖拽上传图片</span>
          <span style={{ fontSize: 11, color: '#ddd', marginTop: 2 }}>也可粘贴剪贴板图片</span>
        </div>
      )}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        style={{ display: 'none' }}
        onChange={handleFileChange}
      />
    </div>
  )
}

/** 图片列表编辑器 - 用于轮播图等多图场景 */
const ImageListEditor: React.FC<{
  value: Array<{ src: string; alt?: string; link?: string }>
  onChange: (value: Array<{ src: string; alt?: string; link?: string }>) => void
  description?: string
}> = ({ value, onChange, description }) => {
  const images = Array.isArray(value) ? value : []
  const fileInputRefs = useRef<(HTMLInputElement | null)[]>([])

  const handleAdd = () => {
    onChange([...images, { src: '', alt: `图片${images.length + 1}`, link: '' }])
  }

  const handleRemove = (index: number) => {
    const newImages = images.filter((_, i) => i !== index)
    onChange(newImages.length > 0 ? newImages : [])
  }

  const handleUpload = (index: number, file: File) => {
    if (!file.type.startsWith('image/')) return
    if (file.size > 5 * 1024 * 1024) {
      message.warning('图片大小不能超过 5MB')
      return
    }
    const reader = new FileReader()
    reader.onload = (ev) => {
      const newImages = [...images]
      newImages[index] = { ...newImages[index], src: ev.target?.result as string }
      onChange(newImages)
    }
    reader.readAsDataURL(file)
  }

  const handleFileChange = (index: number) => (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) handleUpload(index, file)
    e.target.value = ''
  }

  const handleAddFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const newIndex = images.length
      onChange([...images, { src: '', alt: `图片${newIndex + 1}`, link: '' }])
      // 延迟一帧后触发上传（确保 DOM 已更新）
      setTimeout(() => handleUpload(newIndex, file), 0)
    }
    e.target.value = ''
  }

  const handleSrcChange = (index: number, src: string) => {
    const newImages = [...images]
    newImages[index] = { ...newImages[index], src }
    onChange(newImages)
  }

  const handleAltChange = (index: number, alt: string) => {
    const newImages = [...images]
    newImages[index] = { ...newImages[index], alt }
    onChange(newImages)
  }

  const handleMove = (index: number, direction: 'up' | 'down') => {
    const target = direction === 'up' ? index - 1 : index + 1
    if (target < 0 || target >= images.length) return
    const newImages = [...images]
    ;[newImages[index], newImages[target]] = [newImages[target], newImages[index]]
    onChange(newImages)
  }

  return (
    <div className="image-list-editor">
      {description && <div style={{ fontSize: 11, color: '#bbb', marginBottom: 8 }}>{description}</div>}
      <div className="image-list-items">
        {images.map((img, index) => (
          <div key={index} className="image-list-item">
            <div className="image-list-item-index">{index + 1}</div>
            <div className="image-list-item-preview">
              {img.src ? (
                <img src={img.src} alt="" />
              ) : (
                <div className="image-list-item-empty" onClick={() => fileInputRefs.current[index]?.click()}>
                  <PictureOutlined style={{ fontSize: 16, color: '#ccc' }} />
                </div>
              )}
              <input
                ref={el => { fileInputRefs.current[index] = el }}
                type="file"
                accept="image/*"
                style={{ display: 'none' }}
                onChange={handleFileChange(index)}
              />
            </div>
            <div className="image-list-item-controls">
              <Input
                value={img.src}
                onChange={e => handleSrcChange(index, e.target.value)}
                size="small"
                placeholder="图片URL"
                style={{ fontSize: 11 }}
              />
              <Input
                value={img.alt || ''}
                onChange={e => handleAltChange(index, e.target.value)}
                size="small"
                placeholder="描述"
                style={{ fontSize: 11, marginTop: 4 }}
              />
              <div className="image-list-item-actions">
                <Button size="small" type="text" icon={<ArrowUpOutlined />} onClick={() => handleMove(index, 'up')} disabled={index === 0} />
                <Button size="small" type="text" icon={<ArrowDownOutlined />} onClick={() => handleMove(index, 'down')} disabled={index === images.length - 1} />
                <Button size="small" type="text" icon={<UploadOutlined />} onClick={() => fileInputRefs.current[index]?.click()} />
                <Button size="small" type="text" danger icon={<DeleteOutlined />} onClick={() => handleRemove(index)} />
              </div>
            </div>
          </div>
        ))}
      </div>
      <Button
        type="dashed"
        block
        size="small"
        icon={<PlusOutlined />}
        onClick={() => fileInputRefs.current[images.length]?.click()}
        style={{ marginTop: 8 }}
      >
        添加图片
      </Button>
      <input
        ref={el => { fileInputRefs.current[images.length] = el }}
        type="file"
        accept="image/*"
        style={{ display: 'none' }}
        onChange={handleAddFileChange}
      />
    </div>
  )
}

// antd message 需要静态调用
import { message } from 'antd'

/** 根据属性类型渲染对应的编辑控件 */
const PropEditor: React.FC<{
  definition: PropDefinition
  value: any
  onChange: (value: any) => void
}> = ({ definition, value, onChange }) => {
  const { type, options, min, max, step, unit, placeholder, description } = definition

  switch (type) {
    case 'string':
      return (
        <Input
          value={value ?? ''}
          placeholder={placeholder}
          onChange={e => onChange(e.target.value)}
          size="small"
        />
      )
    case 'richText':
      return (
        <TextArea
          value={value ?? ''}
          placeholder={placeholder}
          onChange={e => onChange(e.target.value)}
          rows={3}
          size="small"
        />
      )
    case 'number':
      return (
        <InputNumber
          value={value ?? 0}
          min={min}
          max={max}
          step={step}
          onChange={v => onChange(v)}
          size="small"
          style={{ width: '100%' }}
          addonAfter={unit}
        />
      )
    case 'boolean':
      return <Switch checked={!!value} onChange={v => onChange(v)} size="small" />
    case 'color':
      return (
        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          <ColorPicker value={value || '#333333'} onChange={(_, hex) => onChange(hex)} size="small" />
          <Input
            value={value || ''}
            onChange={e => onChange(e.target.value)}
            size="small"
            style={{ flex: 1 }}
            placeholder="#RRGGBB"
          />
        </div>
      )
    case 'image':
      return <ImageUploader value={value ?? ''} onChange={v => onChange(v)} placeholder={placeholder} />
    case 'imageList':
      return <ImageListEditor value={value || []} onChange={v => onChange(v)} description={description} />
    case 'link':
      return (
        <Input
          value={value ?? ''}
          placeholder={placeholder || '请输入链接URL'}
          onChange={e => onChange(e.target.value)}
          size="small"
        />
      )
    case 'select':
      return (
        <Select
          value={value}
          options={options}
          onChange={v => onChange(v)}
          size="small"
          style={{ width: '100%' }}
        />
      )
    case 'multiSelect':
      return (
        <Select
          value={value || []}
          options={options}
          onChange={v => onChange(v)}
          size="small"
          style={{ width: '100%' }}
          mode="multiple"
        />
      )
    case 'slider':
    case 'range':
      return (
        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          <Slider
            value={value ?? min ?? 0}
            min={min}
            max={max}
            step={step}
            onChange={v => onChange(v)}
            style={{ flex: 1 }}
          />
          <span style={{ fontSize: 12, color: '#999', minWidth: 40, textAlign: 'right' }}>
            {value}{unit}
          </span>
        </div>
      )
    case 'json':
      return (
        <TextArea
          value={typeof value === 'string' ? value : JSON.stringify(value, null, 2)}
          onChange={e => onChange(e.target.value)}
          rows={4}
          size="small"
          placeholder={description}
          className="json-editor"
        />
      )
    case 'date':
      return (
        <Input
          type="datetime-local"
          value={value ? value.replace(' ', 'T').slice(0, 16) : ''}
          onChange={e => onChange(e.target.value)}
          size="small"
          style={{ width: '100%' }}
        />
      )
    case 'size':
      return (
        <div style={{ display: 'flex', gap: 8 }}>
          <InputNumber value={value?.width} placeholder="宽" size="small" style={{ flex: 1 }}
            onChange={v => onChange({ ...(value || {}), width: v })} addonAfter="px" />
          <InputNumber value={value?.height} placeholder="高" size="small" style={{ flex: 1 }}
            onChange={v => onChange({ ...(value || {}), height: v })} addonAfter="px" />
        </div>
      )
    case 'padding':
      return (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6 }}>
          <div><span style={{ fontSize: 11, color: '#999' }}>上</span>
            <InputNumber value={value?.top} size="small" style={{ width: '100%' }}
              onChange={v => onChange({ ...(value || {}), top: v })} addonAfter="px" /></div>
          <div><span style={{ fontSize: 11, color: '#999' }}>右</span>
            <InputNumber value={value?.right} size="small" style={{ width: '100%' }}
              onChange={v => onChange({ ...(value || {}), right: v })} addonAfter="px" /></div>
          <div><span style={{ fontSize: 11, color: '#999' }}>下</span>
            <InputNumber value={value?.bottom} size="small" style={{ width: '100%' }}
              onChange={v => onChange({ ...(value || {}), bottom: v })} addonAfter="px" /></div>
          <div><span style={{ fontSize: 11, color: '#999' }}>左</span>
            <InputNumber value={value?.left} size="small" style={{ width: '100%' }}
              onChange={v => onChange({ ...(value || {}), left: v })} addonAfter="px" /></div>
        </div>
      )
    case 'border':
      return (
        <div style={{ display: 'flex', gap: 6, flexDirection: 'column' }}>
          <InputNumber value={value?.width} size="small" placeholder="粗细"
            onChange={v => onChange({ ...(value || {}), width: v })} addonAfter="px" />
          <Select value={value?.style} size="small" placeholder="样式" style={{ width: '100%' }}
            options={[{ label: '实线', value: 'solid' }, { label: '虚线', value: 'dashed' }, { label: '点线', value: 'dotted' }]}
            onChange={v => onChange({ ...(value || {}), style: v })} />
          <div style={{ display: 'flex', gap: 8 }}>
            <ColorPicker value={value?.color || '#ddd'} size="small"
              onChange={(_, hex) => onChange({ ...(value || {}), color: hex })} />
            <InputNumber value={value?.radius} size="small" style={{ flex: 1 }} placeholder="圆角"
              onChange={v => onChange({ ...(value || {}), radius: v })} addonAfter="px" />
          </div>
        </div>
      )
    default:
      return <Input value={value ?? ''} onChange={e => onChange(e.target.value)} size="small" />
  }
}

/** 属性面板 - 右侧 */
const PropsPanel: React.FC = () => {
  const {
    selectedId, components, selectedComponent,
    removeComponent, duplicateComponent, updateComponentProps,
    moveComponent, importJSON, exportJSON, mode,
  } = useEditorStore()

  const component = selectedComponent()
  const schema = component ? getSchemaByType(component.type) : undefined

  // 按分组归类属性
  const groupedProps = useMemo(() => {
    if (!schema) return {}
    const groups: Record<string, PropDefinition[]> = {}
    schema.props.forEach(prop => {
      const group = prop.group || '基本'
      if (!groups[group]) groups[group] = []
      groups[group].push(prop)
    })
    return groups
  }, [schema])

  const handlePropChange = (propName: string, value: any) => {
    if (!selectedId) return
    updateComponentProps(selectedId, { [propName]: value })
  }

  // 上下移动
  const handleMove = (direction: 'up' | 'down') => {
    if (!selectedId) return
    const index = components.findIndex(c => c.id === selectedId)
    if (index === -1) return
    if (direction === 'up' && index > 0) moveComponent(index, index - 1)
    if (direction === 'down' && index < components.length - 1) moveComponent(index, index + 1)
  }

  // JSON 编辑
  const [jsonText, setJsonText] = useState('')
  const [showJson, setShowJson] = React.useState(false)

  if (mode === 'code') {
    return (
      <div className="props-panel">
        <div className="panel-header"><span className="panel-title">JSON 配置</span></div>
        <div className="json-code-panel">
          <TextArea
            value={jsonText || exportJSON()}
            onChange={e => setJsonText(e.target.value)}
            rows={30}
            style={{ fontFamily: 'monospace', fontSize: 12 }}
          />
          <Space style={{ marginTop: 8, width: '100%' }}>
            <Button size="small" onClick={() => { const ok = importJSON(jsonText); if (ok) setJsonText('') }}>
              导入 JSON
            </Button>
            <Button size="small" onClick={() => {
              const json = exportJSON()
              setJsonText(json)
              navigator.clipboard?.writeText(json)
            }}>
              复制 JSON
            </Button>
          </Space>
        </div>
      </div>
    )
  }

  if (!component || !schema) {
    return (
      <div className="props-panel">
        <div className="panel-header"><span className="panel-title">属性配置</span></div>
        <div className="panel-empty">
          <Empty description="请选择画布中的组件" image={Empty.PRESENTED_IMAGE_SIMPLE} />
        </div>
      </div>
    )
  }

  const componentIndex = components.findIndex(c => c.id === selectedId)

  return (
    <div className="props-panel">
      <div className="panel-header">
        <span className="panel-title">{schema.name}</span>
        <span style={{ fontSize: 11, color: '#999' }}>{schema.type}</span>
      </div>

      <div className="panel-body">
        {/* 组件操作栏 */}
        <div className="component-actions">
          <Tooltip title="上移"><Button size="small" icon={<ArrowUpOutlined />} onClick={() => handleMove('up')} disabled={componentIndex <= 0} /></Tooltip>
          <Tooltip title="下移"><Button size="small" icon={<ArrowDownOutlined />} onClick={() => handleMove('down')} disabled={componentIndex >= components.length - 1} /></Tooltip>
          <Tooltip title="复制"><Button size="small" icon={<CopyOutlined />} onClick={() => selectedId && duplicateComponent(selectedId)} /></Tooltip>
          <Tooltip title="删除"><Button size="small" danger icon={<DeleteOutlined />} onClick={() => selectedId && removeComponent(selectedId)} /></Tooltip>
          <Tooltip title="查看JSON"><Button size="small" icon={<CodeOutlined />} onClick={() => setShowJson(!showJson)} /></Tooltip>
        </div>

        {/* JSON 预览 */}
        {showJson && (
          <div className="json-preview">
            <pre>{JSON.stringify(component, null, 2)}</pre>
          </div>
        )}

        {/* 分组属性面板 */}
        <Collapse defaultActiveKey={Object.keys(groupedProps)} ghost size="small">
          {Object.entries(groupedProps).map(([group, props]) => {
            const hasAdvanced = props.some(p => p.advanced)
            const normalProps = props.filter(p => !p.advanced)
            const advancedProps = props.filter(p => p.advanced)

            return (
              <Panel header={<span className="group-header">{group}</span>} key={group}>
                {normalProps.map(prop => (
                  <div key={prop.name} className="prop-item">
                    <div className="prop-label">
                      {prop.label}
                      {prop.required && <span className="prop-required">*</span>}
                    </div>
                    <PropEditor
                      definition={prop}
                      value={component.props[prop.name]}
                      onChange={v => handlePropChange(prop.name, v)}
                    />
                    {prop.description && <div className="prop-desc">{prop.description}</div>}
                  </div>
                ))}
                {hasAdvanced && (
                  <>
                    <Divider style={{ margin: '8px 0', fontSize: 11, color: '#999' }}>高级配置</Divider>
                    {advancedProps.map(prop => (
                      <div key={prop.name} className="prop-item">
                        <div className="prop-label">
                          {prop.label}
                          {prop.required && <span className="prop-required">*</span>}
                        </div>
                        <PropEditor
                          definition={prop}
                          value={component.props[prop.name]}
                          onChange={v => handlePropChange(prop.name, v)}
                        />
                        {prop.description && <div className="prop-desc">{prop.description}</div>}
                      </div>
                    ))}
                  </>
                )}
              </Panel>
            )
          })}
        </Collapse>
      </div>
    </div>
  )
}

export default PropsPanel
