import React from 'react'
import { useEditorStore, useActivityStore } from '../../stores'
import { renderWidget } from '../widgets'
import { Button } from 'antd'
import { ArrowLeftOutlined } from '@ant-design/icons'
import './PreviewPage.less'

/** 活动预览页面 - 根据编辑器中的组件配置渲染最终效果 */
const PreviewPage: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const { components } = useEditorStore()
  const { currentActivity } = useActivityStore()

  return (
    <div className="preview-page">
      {/* 预览模式顶栏 */}
      <div className="preview-topbar">
        <Button type="text" icon={<ArrowLeftOutlined />} onClick={onBack}>
          返回编辑
        </Button>
        <span className="preview-title">
          {currentActivity?.name || '活动预览'}
        </span>
        <div style={{ width: 80 }} />
      </div>

      {/* 手机预览框 */}
      <div className="preview-phone">
        <div className="preview-screen">
          <div className="preview-content">
            {components.length === 0 ? (
              <div style={{ textAlign: 'center', padding: 80, color: '#ccc' }}>
                暂无组件，请先在编辑器中添加组件
              </div>
            ) : (
              components.map(instance => (
                <div key={instance.id} style={instance.style}>
                  {renderWidget(instance, false)}
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default PreviewPage
