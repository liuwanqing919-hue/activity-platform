import React, { useEffect } from 'react'
import {
  Card, Button, Tag, Space, Modal, Input, message, Empty, Dropdown, Tooltip, Row, Col, Statistic,
} from 'antd'
import {
  PlusOutlined, EditOutlined, DeleteOutlined, CopyOutlined,
  ExclamationCircleOutlined, MoreOutlined, RocketOutlined, StopOutlined,
  FileTextOutlined, ClockCircleOutlined,
} from '@ant-design/icons'
import { useActivityStore } from '../stores'
import { Activity, ActivityStatus } from '../types/schema'
import './ActivityList.less'

const { confirm } = Modal

const statusConfig: Record<ActivityStatus, { label: string; color: string }> = {
  draft: { label: '草稿', color: 'default' },
  published: { label: '已发布', color: 'green' },
  offline: { label: '已下线', color: 'orange' },
  archived: { label: '已归档', color: 'default' },
}

/** 活动列表页面 */
const ActivityList: React.FC<{ onEdit: (activity: Activity) => void }> = ({ onEdit }) => {
  const {
    activities, loadActivities, createActivity, deleteActivity, duplicateActivity,
    updateActivityStatus,
  } = useActivityStore()

  useEffect(() => {
    loadActivities()
  }, [])

  const handleCreate = () => {
    let name = ''
    Modal.confirm({
      title: '创建新活动',
      icon: <PlusOutlined />,
      content: (
        <Input
          placeholder="请输入活动名称"
          defaultValue=""
          onChange={e => name = e.target.value}
          style={{ marginTop: 12 }}
          onPressEnter={() => {
            if (!name.trim()) { message.warning('请输入活动名称'); return }
            const activity = createActivity(name.trim())
            Modal.destroyAll()
            onEdit(activity)
          }}
          autoFocus
        />
      ),
      okText: '创建',
      cancelText: '取消',
      onOk: () => {
        if (!name.trim()) { message.warning('请输入活动名称'); return Promise.reject(); }
        const activity = createActivity(name.trim())
        onEdit(activity)
      },
    })
  }

  const handleDelete = (activity: Activity) => {
    confirm({
      title: '确认删除',
      icon: <ExclamationCircleOutlined />,
      content: `确定要删除活动「${activity.name}」吗？此操作不可恢复。`,
      okText: '删除',
      okType: 'danger',
      cancelText: '取消',
      onOk: () => deleteActivity(activity.id),
    })
  }

  const handleDuplicate = (activity: Activity) => {
    const newActivity = duplicateActivity(activity.id)
    if (newActivity) message.success(`已复制活动「${activity.name}」`)
  }

  const handleStatusChange = (activity: Activity, status: ActivityStatus) => {
    updateActivityStatus(activity.id, status)
    const labels: Record<ActivityStatus, string> = {
      draft: '已转为草稿', published: '已发布', offline: '已下线', archived: '已归档',
    }
    message.success(labels[status])
  }

  const formatDate = (dateStr: string) => {
    const d = new Date(dateStr)
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')} ${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`
  }

  return (
    <div className="activity-list-page">
      <div className="page-header">
        <div>
          <h1 style={{ margin: 0, fontSize: 24, fontWeight: 700 }}>活动管理</h1>
          <p style={{ margin: '4px 0 0', color: '#999', fontSize: 13 }}>
            组件化活动配置平台 · 支持拖拽搭建、实时预览、一键发布
          </p>
        </div>
        <Button type="primary" size="large" icon={<PlusOutlined />} onClick={handleCreate}>
          创建活动
        </Button>
      </div>

      {/* 统计概览 */}
      <Row gutter={16} style={{ marginBottom: 24 }}>
        <Col span={6}>
          <Card size="small"><Statistic title="全部活动" value={activities.length} /></Card>
        </Col>
        <Col span={6}>
          <Card size="small"><Statistic title="草稿" value={activities.filter(a => a.status === 'draft').length} /></Card>
        </Col>
        <Col span={6}>
          <Card size="small"><Statistic title="已发布" value={activities.filter(a => a.status === 'published').length} valueStyle={{ color: '#52c41a' }} /></Card>
        </Col>
        <Col span={6}>
          <Card size="small"><Statistic title="已下线" value={activities.filter(a => a.status === 'offline').length} /></Card>
        </Col>
      </Row>

      {/* 活动列表 */}
      {activities.length === 0 ? (
        <div style={{ padding: '80px 0' }}>
          <Empty
            description="暂无活动"
            image={Empty.PRESENTED_IMAGE_SIMPLE}
          >
            <Button type="primary" icon={<PlusOutlined />} onClick={handleCreate}>
              创建第一个活动
            </Button>
          </Empty>
        </div>
      ) : (
        <Row gutter={[16, 16]}>
          {activities.map(activity => (
            <Col key={activity.id} xs={24} sm={12} lg={8} xl={6}>
              <div className="activity-card-wrapper" onClick={() => onEdit(activity)}>
                <Card
                  hoverable
                  className="activity-card"
                  actions={[
                    <Tooltip title="编辑" key="edit"><Button type="text" size="small" icon={<EditOutlined />} /></Tooltip>,
                    <Tooltip title="复制" key="copy"><Button type="text" size="small" icon={<CopyOutlined />}
                      onClick={(e) => { e.stopPropagation(); handleDuplicate(activity) }} /></Tooltip>,
                    <Dropdown key="more" menu={{
                      items: [
                        ...(activity.status === 'draft' ? [{ key: 'publish', label: '发布', icon: <RocketOutlined /> }] : []),
                        ...(activity.status === 'published' ? [{ key: 'offline', label: '下线', icon: <StopOutlined /> }] : []),
                        ...(activity.status !== 'draft' ? [{ key: 'draft', label: '转草稿', icon: <FileTextOutlined /> }] : []),
                        { type: 'divider' },
                        { key: 'delete', label: '删除', icon: <DeleteOutlined />, danger: true },
                      ],
                      onClick: ({ key }) => {
                        if (key === 'delete') handleDelete(activity)
                        else if (key === 'publish') handleStatusChange(activity, 'published')
                        else if (key === 'offline') handleStatusChange(activity, 'offline')
                        else if (key === 'draft') handleStatusChange(activity, 'draft')
                      },
                    }} trigger={['click']}>
                      <Button type="text" size="small" icon={<MoreOutlined />}
                        onClick={(e) => e.stopPropagation()} />
                    </Dropdown>,
                  ]}
                >
                  <div className="activity-card-cover">
                    <div className="activity-card-placeholder">
                      <FileTextOutlined style={{ fontSize: 32, color: '#ddd' }} />
                    </div>
                    <Tag className="activity-card-status" color={statusConfig[activity.status].color}>
                      {statusConfig[activity.status].label}
                    </Tag>
                  </div>
                  <div className="activity-card-body">
                    <div className="activity-card-name">{activity.name}</div>
                    {activity.description && <div className="activity-card-desc">{activity.description}</div>}
                    <div className="activity-card-meta">
                      <span><ClockCircleOutlined /> {formatDate(activity.updatedAt)}</span>
                      <span>{activity.pages[0]?.components.length || 0} 个组件</span>
                    </div>
                  </div>
                </Card>
              </div>
            </Col>
          ))}
        </Row>
      )}
    </div>
  )
}

export default ActivityList
