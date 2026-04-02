import React from 'react'
import { ComponentInstance } from '../../types/schema'
import {
  Typography, Image, Button as AntButton, Carousel, Input, Select, Checkbox,
  Progress, Divider, Tabs, Collapse,
} from 'antd'
import {
  ClockCircleOutlined, SyncOutlined, TrophyOutlined, ArrowLeftOutlined,
  ShareAltOutlined, GiftOutlined, CloseOutlined, CheckCircleOutlined,
} from '@ant-design/icons'
import './widgets.less'

const { Text, Title } = Typography
const { TextArea } = Input

// ===================== 组件渲染工厂 =====================

interface WidgetProps {
  instance: ComponentInstance
  isEditing?: boolean
}

/** 组件注册表：type -> 渲染组件 */
const widgetRegistry: Record<string, React.FC<WidgetProps>> = {}

export function registerWidget(type: string, component: React.FC<WidgetProps>) {
  widgetRegistry[type] = component
}

export function renderWidget(instance: ComponentInstance, isEditing = false): React.ReactNode {
  const Component = widgetRegistry[instance.type]
  if (!Component) {
    return (
      <div className="widget-placeholder">
        <p>未知组件: {instance.type}</p>
      </div>
    )
  }
  return <Component instance={instance} isEditing={isEditing} />
}

// ===================== 基础组件 =====================

/** 文本组件 */
const TextWidget: React.FC<WidgetProps> = ({ instance }) => {
  const { content, fontSize, color, fontWeight, textAlign, lineHeight, backgroundColor, padding } = instance.props
  return (
    <div
      className="widget-text"
      style={{
        fontSize: `${fontSize}px`,
        color,
        fontWeight,
        textAlign,
        lineHeight,
        backgroundColor,
        padding: padding ? `${padding.top}px ${padding.right}px ${padding.bottom}px ${padding.left}px` : undefined,
      }}
    >
      {content}
    </div>
  )
}

/** 图片组件 */
const ImageWidget: React.FC<WidgetProps> = ({ instance }) => {
  const { src, alt, objectFit, borderRadius, mode } = instance.props
  return (
    <div className="widget-image" style={{ borderRadius: `${borderRadius}px`, overflow: 'hidden' }}>
      {src ? (
        <img src={src} alt={alt} style={{ width: '100%', height: '100%', objectFit, display: 'block' }} />
      ) : (
        <div className="image-placeholder">
          <span>请设置图片地址</span>
          <span style={{ fontSize: 12, color: '#999', marginTop: 4 }}>{objectFit} · 圆角{borderRadius}px</span>
        </div>
      )}
    </div>
  )
}

/** 按钮组件 */
const ButtonWidget: React.FC<WidgetProps> = ({ instance }) => {
  const { text, type, size, block, danger, gradient, gradientStart, gradientEnd, borderRadius, action } = instance.props
  const gradientStyle = gradient
    ? { background: `linear-gradient(135deg, ${gradientStart}, ${gradientEnd})`, border: 'none', color: '#fff' }
    : undefined
  return (
    <div className="widget-button" style={{ width: block ? '100%' : 'auto' }}>
      <AntButton
        type={gradient ? 'default' : type}
        size={size}
        danger={danger}
        block={block}
        style={{ ...gradientStyle, borderRadius: `${borderRadius}px`, height: instance.style?.height || 'auto' }}
      >
        {text}
      </AntButton>
    </div>
  )
}

/** 分隔线 */
const DividerWidget: React.FC<WidgetProps> = ({ instance }) => {
  const { style: lineStyle, color, thickness, text: dividerText } = instance.props
  return (
    <div className="widget-divider">
      <Divider style={{ borderColor: color, borderWidth: `${thickness}px`, borderStyle: lineStyle }}>
        {dividerText || null}
      </Divider>
    </div>
  )
}

/** 导航栏 */
const NavBarWidget: React.FC<WidgetProps> = ({ instance }) => {
  const { title, showBack, showShare, backgroundColor, color, fixed } = instance.props
  return (
    <div className="widget-navbar" style={{ backgroundColor, color, position: fixed ? 'sticky' : 'relative', top: fixed ? 0 : undefined, zIndex: 100 }}>
      <div className="navbar-inner">
        {showBack && <ArrowLeftOutlined style={{ fontSize: 18 }} />}
        <span className="navbar-title">{title}</span>
        {showShare && <ShareAltOutlined style={{ fontSize: 18 }} />}
      </div>
    </div>
  )
}

/** 进度条 */
const ProgressBarWidget: React.FC<WidgetProps> = ({ instance }) => {
  const { title, current, total, color: progressColor, showText, strokeWidth } = instance.props
  const percent = total > 0 ? Math.min(Math.round((current / total) * 100), 100) : 0
  return (
    <div className="widget-progress">
      {title && <Text style={{ fontSize: 13, marginBottom: 6, display: 'block' }}>{title}</Text>}
      <Progress percent={percent} strokeColor={progressColor} showInfo={showText} strokeWidth={strokeWidth} />
    </div>
  )
}

/** 富文本/规则说明 */
const RichTextWidget: React.FC<WidgetProps> = ({ instance }) => {
  const { title, content, collapsible, defaultExpanded, fontSize, color } = instance.props
  const text = (
    <div className="widget-rich-text" style={{ fontSize: `${fontSize}px`, color }}>
      {title && <Text strong style={{ display: 'block', marginBottom: 8, fontSize: 14, color: '#333' }}>{title}</Text>}
      <div style={{ whiteSpace: 'pre-wrap' }}>{content}</div>
    </div>
  )
  if (collapsible) {
    return (
      <Collapse defaultActiveKey={defaultExpanded ? ['1'] : []} ghost style={{ background: 'transparent' }}
        items={[{
          key: '1',
          label: <Text style={{ fontSize: 14 }}>{title}</Text>,
          children: <div style={{ whiteSpace: 'pre-wrap', fontSize: `${fontSize}px`, color }}>{content}</div>,
        }]}
      />
    )
  }
  return text
}

// ===================== 媒体组件 =====================

/** 轮播图 */
const CarouselWidget: React.FC<WidgetProps> = ({ instance }) => {
  const { images, autoplay, interval, showDots, effect, borderRadius } = instance.props
  const validImages = Array.isArray(images) ? images.filter((img: any) => img.src) : []
  return (
    <div className="widget-carousel" style={{ borderRadius: `${borderRadius}px`, overflow: 'hidden' }}>
      {validImages.length > 0 ? (
        <Carousel autoplay={autoplay} dots={showDots} autoplaySpeed={interval} effect={effect}>
          {validImages.map((img: any, i: number) => (
            <div key={i}>
              <img src={img.src} alt={img.alt} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>
          ))}
        </Carousel>
      ) : (
        <div className="carousel-placeholder">
          <span>轮播图组件</span>
          <span style={{ fontSize: 12, color: '#999', marginTop: 4 }}>请在属性面板配置图片</span>
        </div>
      )}
    </div>
  )
}

/** 视频组件 */
const VideoWidget: React.FC<WidgetProps> = ({ instance }) => {
  const { src, poster, controls } = instance.props
  return (
    <div className="widget-video">
      {src ? (
        <video
          src={src}
          poster={poster}
          controls={controls}
          style={{ width: '100%', height: '100%', borderRadius: 8 }}
          playsInline
        />
      ) : (
        <div className="video-placeholder">
          <span style={{ fontSize: 36 }}>▶</span>
          <span style={{ fontSize: 12, color: '#999', marginTop: 8 }}>请设置视频地址</span>
        </div>
      )}
    </div>
  )
}

// ===================== 表单组件 =====================

/** 输入框 */
const InputWidget: React.FC<WidgetProps> = ({ instance }) => {
  const { label, placeholder, inputType, required } = instance.props
  return (
    <div className="widget-input">
      {label && <Text style={{ display: 'block', marginBottom: 4, fontSize: 14 }}>{label}{required && <Text type="danger"> *</Text>}</Text>}
      <Input type={inputType} placeholder={placeholder} size="large" />
    </div>
  )
}

/** 下拉选择 */
const SelectWidget: React.FC<WidgetProps> = ({ instance }) => {
  const { label, placeholder, options: optionsStr, required } = instance.props
  let options: Array<{ label: string; value: string }> = []
  try { options = JSON.parse(optionsStr || '[]') } catch {}
  return (
    <div className="widget-select">
      {label && <Text style={{ display: 'block', marginBottom: 4, fontSize: 14 }}>{label}{required && <Text type="danger"> *</Text>}</Text>}
      <Select placeholder={placeholder} size="large" style={{ width: '100%' }} options={options} />
    </div>
  )
}

/** 复选框 */
const CheckboxWidget: React.FC<WidgetProps> = ({ instance }) => {
  const { label, checked, linkText, linkUrl } = instance.props
  return (
    <div className="widget-checkbox">
      <Checkbox defaultChecked={checked}>
        <span style={{ fontSize: 13, color: '#666' }}>{label}</span>
        {linkText && linkUrl && (
          <a href={linkUrl} target="_blank" rel="noopener noreferrer" style={{ color: '#ff4757', marginLeft: 4 }}>{linkText}</a>
        )}
      </Checkbox>
    </div>
  )
}

// ===================== 营销组件 =====================

/** 倒计时 */
const CountdownWidget: React.FC<WidgetProps> = ({ instance }) => {
  const { title, targetTime, theme, showDays, showHours, showMinutes, showSeconds, endText } = instance.props
  const [timeLeft, setTimeLeft] = React.useState({ days: 0, hours: 0, minutes: 0, seconds: 0 })
  const [ended, setEnded] = React.useState(false)

  React.useEffect(() => {
    if (!targetTime) return
    const target = new Date(targetTime).getTime()
    const update = () => {
      const now = Date.now()
      const diff = target - now
      if (diff <= 0) { setEnded(true); return }
      setTimeLeft({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((diff / (1000 * 60)) % 60),
        seconds: Math.floor((diff / 1000) % 60),
      })
    }
    update()
    const timer = setInterval(update, 1000)
    return () => clearInterval(timer)
  }, [targetTime])

  if (ended) {
    return (
      <div className={`widget-countdown theme-${theme}`}>
        <Text style={{ fontSize: 16 }}>{endText}</Text>
      </div>
    )
  }

  const themeColors: Record<string, string> = {
    dark: '#1a1a2e', light: '#f8f9fa', red: '#ff4757', gold: '#f9ca24',
  }

  const blocks: Array<{ value: number; label: string }> = []
  if (showDays) blocks.push({ value: timeLeft.days, label: '天' })
  if (showHours) blocks.push({ value: timeLeft.hours, label: '时' })
  if (showMinutes) blocks.push({ value: timeLeft.minutes, label: '分' })
  if (showSeconds) blocks.push({ value: timeLeft.seconds, label: '秒' })

  return (
    <div className={`widget-countdown theme-${theme}`} style={{ backgroundColor: themeColors[theme] || themeColors.dark }}>
      <div className="countdown-title">{title}</div>
      <div className="countdown-blocks">
        {blocks.map((b, i) => (
          <React.Fragment key={b.label}>
            {i > 0 && <span className="countdown-sep">:</span>}
            <div className="countdown-block">
              <span className="countdown-value">{String(b.value).padStart(2, '0')}</span>
              <span className="countdown-unit">{b.label}</span>
            </div>
          </React.Fragment>
        ))}
      </div>
    </div>
  )
}

/** 优惠券 */
const CouponWidget: React.FC<WidgetProps> = ({ instance }) => {
  const { couponType, value, condition, validPeriod, description, colorScheme, receiveBtnText, receivedBtnText } = instance.props
  const [received, setReceived] = React.useState(false)

  const colorMap: Record<string, { bg: string; gradient: string }> = {
    red: { bg: '#fff5f5', gradient: 'linear-gradient(135deg, #ff6b6b, #ee5a24)' },
    orange: { bg: '#fff8f0', gradient: 'linear-gradient(135deg, #ffa502, #ff6348)' },
    blue: { bg: '#f0f5ff', gradient: 'linear-gradient(135deg, #74b9ff, #0984e3)' },
    purple: { bg: '#f8f0ff', gradient: 'linear-gradient(135deg, #a29bfe, #6c5ce7)' },
  }
  const colors = colorMap[colorScheme] || colorMap.red

  const displayValue = couponType === 'percent' ? `${value}折` : couponType === 'cash' ? `¥${value}` : `¥${value}`

  return (
    <div className="widget-coupon" style={{ background: colors.bg }}>
      <div className="coupon-left" style={{ background: colors.gradient }}>
        <div className="coupon-value">{displayValue}</div>
        <div className="coupon-condition">{condition}</div>
      </div>
      <div className="coupon-right">
        <div className="coupon-valid">{validPeriod}</div>
        <div className="coupon-desc">{description}</div>
        <div className="coupon-action">
          {received ? (
            <AntButton size="small" disabled style={{ borderRadius: 15 }}>
              <CheckCircleOutlined /> {receivedBtnText || '已领取'}
            </AntButton>
          ) : (
            <AntButton
              type="primary"
              danger
              size="small"
              style={{ borderRadius: 15, background: colors.gradient, border: 'none' }}
              onClick={() => setReceived(true)}
            >
              <GiftOutlined /> {receiveBtnText || '立即领取'}
            </AntButton>
          )}
        </div>
      </div>
    </div>
  )
}

/** 抽奖转盘 */
const LotteryWidget: React.FC<WidgetProps> = ({ instance }) => {
  const { lotteryType, title, prizes: prizesStr, buttonText, themeColor } = instance.props
  const [prizes, setPrizes] = React.useState<any[]>([])
  const [spinning, setSpinning] = React.useState(false)
  const [result, setResult] = React.useState<string | null>(null)
  const [rotation, setRotation] = React.useState(0)

  React.useEffect(() => {
    try { setPrizes(JSON.parse(prizesStr || '[]')) } catch { setPrizes([]) }
  }, [prizesStr])

  const doLottery = () => {
    if (spinning || prizes.length === 0) return
    setSpinning(true)
    setResult(null)
    // 加权随机
    const totalWeight = prizes.reduce((s: number, p: any) => s + (p.probability || 0), 0)
    let random = Math.random() * totalWeight
    let winIndex = 0
    for (let i = 0; i < prizes.length; i++) {
      random -= prizes[i].probability
      if (random <= 0) { winIndex = i; break }
    }
    // 转盘动画
    const extraTurns = 5 + Math.floor(Math.random() * 3)
    const targetAngle = extraTurns * 360 + (360 / prizes.length) * winIndex
    const newRotation = rotation + targetAngle
    setRotation(newRotation)
    setTimeout(() => {
      setSpinning(false)
      setResult(prizes[winIndex]?.name || '未中奖')
    }, 4000)
  }

  if (lotteryType === 'grid') {
    return (
      <div className="widget-lottery">
        <div className="lottery-title">{title}</div>
        <div className="lottery-grid">
          {/* 9宫格：4角 + 4边中 + 1中心按钮 */}
          {Array.from({ length: 9 }).map((_, i) => {
            if (i === 4) {
              return (
                <div key={i} className="lottery-grid-center">
                  <AntButton
                    type="primary"
                    shape="circle"
                    size="large"
                    loading={spinning}
                    style={{ background: themeColor, border: 'none', width: 100, height: 100, fontSize: 16 }}
                    onClick={doLottery}
                  >
                    {buttonText || '抽奖'}
                  </AntButton>
                </div>
              )
            }
            // 映射到奖品：0,1,2,7,-1,3,6,5,4
            const prizeMap = [0, 1, 2, 3, -1, 4, 5, 6, 7]
            const prizeIdx = prizeMap[i]
            const prize = prizes[prizeIdx]
            return (
              <div key={i} className="lottery-grid-cell" style={{ background: prize?.color || '#f0f0f0' }}>
                <div className="grid-prize-name">{prize?.name || '—'}</div>
              </div>
            )
          })}
        </div>
        {result && <div className="lottery-result">🎉 恭喜获得: {result}</div>}
      </div>
    )
  }

  // 大转盘
  return (
    <div className="widget-lottery">
      <div className="lottery-title">{title}</div>
      <div className="lottery-wheel-container">
        <div
          className="lottery-wheel"
          style={{
            transform: `rotate(${rotation}deg)`,
            background: `conic-gradient(${prizes.map((p: any, i: number) => `${p.color || '#f0f0f0'} ${(360 / prizes.length) * i}deg ${(360 / prizes.length) * (i + 1)}deg`).join(', ')})`,
          }}
        >
          {prizes.map((p: any, i: number) => (
            <div
              key={i}
              className="wheel-prize"
              style={{ transform: `rotate(${(360 / prizes.length) * (i + 0.5)}deg) translateY(-130px)`, fontSize: 14 }}
            >
              {p.name}
            </div>
          ))}
        </div>
        <div className="wheel-pointer">▼</div>
        <div className="wheel-center">
          <AntButton
            type="primary"
            shape="circle"
            loading={spinning}
            style={{ background: themeColor, border: 'none', width: 80, height: 80, fontSize: 15, fontWeight: 'bold' }}
            onClick={doLottery}
          >
            {buttonText || '抽奖'}
          </AntButton>
        </div>
      </div>
      {result && <div className="lottery-result">🎉 恭喜获得: {result}</div>}
    </div>
  )
}

/** 砸金蛋 */
const SmashEggWidget: React.FC<WidgetProps> = ({ instance }) => {
  const {
    title, subtitle, prizes: prizesStr, eggCount,
    buttonText, themeColor, bgColor, showParticle,
  } = instance.props

  const [prizes] = React.useState<any[]>(() => {
    try { return JSON.parse(prizesStr || '[]') } catch { return [] }
  })
  const [smashing, setSmashing] = React.useState<number | null>(null)
  const [smashed, setSmashed] = React.useState<Set<number>>(new Set())
  const [result, setResult] = React.useState<{ name: string; eggIndex: number } | null>(null)
  const [particles, setParticles] = React.useState<{ id: number; x: number; y: number; color: string }[]>([])
  const [shakeClass, setShakeClass] = React.useState('')
  const particleIdRef = React.useRef(0)

  const count = Math.max(1, parseInt(eggCount as string) || 3)

  const doSmash = (index: number) => {
    if (smashing !== null || smashed.has(index) || prizes.length === 0) return
    setSmashing(index)
    setShakeClass('egg-shaking')

    setTimeout(() => {
      setShakeClass('')
      // 加权随机
      const totalWeight = prizes.reduce((s: number, p: any) => s + (p.probability || 0), 0)
      let random = Math.random() * totalWeight
      let winIndex = 0
      for (let i = 0; i < prizes.length; i++) {
        random -= prizes[i].probability
        if (random <= 0) { winIndex = i; break }
      }

      setSmashed(prev => new Set([...prev, index]))
      setSmashing(null)
      setResult({ name: prizes[winIndex]?.name || '未中奖', eggIndex: index })

      // 碎蛋粒子特效
      if (showParticle) {
        const colors = ['#F5A623', '#FFD700', '#E8B04B', '#FFC107', '#FFE082']
        const newParticles = Array.from({ length: 12 }).map(() => ({
          id: ++particleIdRef.current,
          x: Math.random() * 100 - 50,
          y: -(Math.random() * 60 + 20),
          color: colors[Math.floor(Math.random() * colors.length)],
        }))
        setParticles(newParticles)
        setTimeout(() => setParticles([]), 1200)
      }
    }, 600)
  }

  return (
    <div className="widget-smash-egg" style={{ background: bgColor || '#FFF8E7' }}>
      <div className="smash-egg-header">
        <div className="smash-egg-title" style={{ color: themeColor || '#F5A623' }}>{title}</div>
        {subtitle && <div className="smash-egg-subtitle">{subtitle}</div>}
      </div>

      <div className="smash-egg-container">
        <div className="smash-egg-row">
          {Array.from({ length: count }).map((_, i) => {
            const isSmashing = smashing === i
            const isSmashed = smashed.has(i)
            const isResult = result?.eggIndex === i
            return (
              <div key={i} className="smash-egg-item">
                {particles.length > 0 && isSmashed && (
                  <div className="smash-egg-particles">
                    {particles.map(p => (
                      <span
                        key={p.id}
                        className="smash-egg-particle"
                        style={{
                          '--px': `${p.x}px`,
                          '--py': `${p.y}px`,
                          background: p.color,
                        } as React.CSSProperties}
                      />
                    ))}
                  </div>
                )}
                  {isSmashed ? (
                  <div className="smash-egg-opened">
                    <div className="smash-egg-prize-reveal" style={{ borderColor: themeColor || '#F5A623' }}>
                      {isResult ? result.name : '？？？'}
                    </div>
                    <div className="smash-egg-halves">
                      <div className="smash-egg-half smash-egg-half-left" style={{ background: `linear-gradient(135deg, ${themeColor}22, ${themeColor}44)` }} />
                      <div className="smash-egg-half smash-egg-half-right" style={{ background: `linear-gradient(225deg, ${themeColor}22, ${themeColor}44)` }} />
                    </div>
                  </div>
                ) : (
                  <div
                    className={`smash-egg-egg ${isSmashing ? shakeClass : ''}`}
                    onClick={() => doSmash(i)}
                    style={{ cursor: isSmashing ? 'wait' : 'pointer' }}
                  >
                    <div className="smash-egg-body" style={{
                      background: `radial-gradient(ellipse at 35% 30%, #FFE082 0%, #F5A623 50%, #E08A1E 100%)`,
                      boxShadow: isSmashing
                        ? `0 0 30px ${themeColor}88, 0 0 60px ${themeColor}44`
                        : `0 4px 15px rgba(0,0,0,0.15)`,
                    }}>
                      <div className="smash-egg-highlight" />
                      <div className="smash-egg-question">?</div>
                    </div>
                    <div className="smash-egg-shadow" />
                  </div>
                )}
                <div className="smash-egg-label">
                  {isSmashed ? (isResult ? '已砸开' : '已砸开') : `金蛋 ${i + 1}`}
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {result && (
        <div className="smash-egg-result">
          <div className="smash-egg-result-text">
            🎉 恭喜获得: <strong style={{ color: themeColor }}>{result.name}</strong>
          </div>
          <button
            className="smash-egg-close-btn"
            onClick={() => setResult(null)}
            style={{ background: themeColor }}
          >
            继续砸蛋
          </button>
        </div>
      )}
    </div>
  )
}

/** 排行榜 */
const RankingWidget: React.FC<WidgetProps> = ({ instance }) => {
  const { title, rankData: rankDataStr, displayCount, showMedal, valueUnit, themeColor } = instance.props
  let rankData: any[] = []
  try { rankData = JSON.parse(rankDataStr || '[]') } catch {}
  const displayData = rankData.slice(0, displayCount || 10)

  const medals = ['🥇', '🥈', '🥉']

  return (
    <div className="widget-ranking">
      <div className="ranking-header" style={{ background: themeColor || '#ff6b6b' }}>
        <span>{title}</span>
      </div>
      <div className="ranking-list">
        {displayData.map((item: any, i: number) => (
          <div key={i} className={`ranking-item ${i < 3 ? 'top-3' : ''}`}>
            <div className="ranking-rank">
              {showMedal && i < 3 ? medals[i] : <span style={{ fontWeight: 'bold' }}>{item.rank}</span>}
            </div>
            <div className="ranking-avatar">
              {item.avatar ? <img src={item.avatar} alt="" /> : <span>{(item.name || '?')[0]}</span>}
            </div>
            <div className="ranking-info">
              <div className="ranking-name">{item.name}</div>
            </div>
            <div className="ranking-value" style={{ color: i === 0 ? themeColor : '#333' }}>
              {item.value}{valueUnit}
            </div>
          </div>
        ))}
        {displayData.length === 0 && <div className="ranking-empty">暂无数据</div>}
      </div>
    </div>
  )
}

/** 弹窗组件（编辑器中显示为占位，实际渲染时弹出） */
const ModalWidget: React.FC<WidgetProps> = ({ instance, isEditing }) => {
  const { trigger, title, content, imageUrl, showClose, buttonText } = instance.props
  const [visible, setVisible] = React.useState(false)
  const [triggered, setTriggered] = React.useState(false)

  React.useEffect(() => {
    if (!isEditing) {
      if (trigger === 'onEnter') { setVisible(true); setTriggered(true) }
      else if (trigger === 'timer' && instance.props.delay) {
        const t = setTimeout(() => { setVisible(true); setTriggered(true) }, (instance.props.delay || 0) * 1000)
        return () => clearTimeout(t)
      }
    }
  }, [trigger, isEditing])

  if (isEditing) {
    return (
      <div className="widget-modal-placeholder">
        <span>📢 弹窗组件</span>
        <span style={{ fontSize: 12, color: '#999', marginTop: 4 }}>
          触发方式: {trigger === 'onEnter' ? '进入页面' : trigger === 'timer' ? `定时${instance.props.delay || 0}秒` : '手动'}
        </span>
        {!triggered && (
          <AntButton size="small" type="link" onClick={() => setVisible(true)}>预览弹窗</AntButton>
        )}
      </div>
    )
  }

  return (
    <>
      {trigger === 'manual' && !triggered && (
        <div style={{ textAlign: 'center', padding: 10 }}>
          <AntButton type="primary" onClick={() => { setVisible(true); setTriggered(true) }}>打开弹窗</AntButton>
        </div>
      )}
      {visible && (
        <div className="widget-modal-overlay" onClick={() => instance.props.maskClosable !== false && setVisible(false)}>
          <div className="widget-modal" onClick={e => e.stopPropagation()}>
            {showClose !== false && (
              <div className="modal-close" onClick={() => setVisible(false)}><CloseOutlined /></div>
            )}
            {title && <div className="modal-title">{title}</div>}
            {imageUrl && <img src={imageUrl} alt="" style={{ width: '100%', borderRadius: 8 }} />}
            <div className="modal-content">{content}</div>
            <AntButton type="primary" block onClick={() => setVisible(false)} style={{ marginTop: 16 }}>
              {buttonText || '我知道了'}
            </AntButton>
          </div>
        </div>
      )}
    </>
  )
}

// ===================== 布局组件 =====================

/** 容器 */
const ContainerWidget: React.FC<WidgetProps> = ({ instance, children }) => {
  const { layout, gap, justifyContent, alignItems, backgroundColor, padding, borderRadius, border } = instance.props
  return (
    <div
      className="widget-container"
      style={{
        display: 'flex',
        flexDirection: layout === 'horizontal' ? 'row' : 'column',
        gap: `${gap}px`,
        justifyContent,
        alignItems,
        backgroundColor,
        padding: padding ? `${padding.top}px ${padding.right}px ${padding.bottom}px ${padding.left}px` : undefined,
        borderRadius: `${borderRadius}px`,
        border: border?.width ? `${border.width}px ${border.style} ${border.color}` : undefined,
        minHeight: 40,
      }}
    >
      {children}
    </div>
  )
}

/** 空白间距 */
const SpacerWidget: React.FC<WidgetProps> = ({ instance }) => {
  const { height, backgroundColor } = instance.props
  return (
    <div
      className="widget-spacer"
      style={{ height: `${height}px`, backgroundColor, width: '100%' }}
    >
      {instance.props._showGuide && <div className="spacer-guide">{height}px</div>}
    </div>
  )
}

/** 网格布局 */
const GridWidget: React.FC<WidgetProps> = ({ instance, children }) => {
  const { columns, gap, padding } = instance.props
  return (
    <div
      className="widget-grid"
      style={{
        display: 'grid',
        gridTemplateColumns: `repeat(${columns}, 1fr)`,
        gap: `${gap}px`,
        padding: padding ? `${padding.top}px ${padding.right}px ${padding.bottom}px ${padding.left}px` : undefined,
      }}
    >
      {children}
    </div>
  )
}

/** 选项卡 */
const TabsWidget: React.FC<WidgetProps> = ({ instance }) => {
  const { items: itemsStr, defaultActiveKey, type: tabsType } = instance.props
  let items: Array<{ key: string; label: string }> = []
  try { items = JSON.parse(itemsStr || '[]') } catch {}
  return (
    <div className="widget-tabs">
      <Tabs
        defaultActiveKey={defaultActiveKey}
        type={tabsType}
        items={items.map(item => ({
          key: item.key,
          label: item.label,
          children: <div style={{ padding: 16, minHeight: 100, textAlign: 'center', color: '#999' }}>选项卡内容区域</div>,
        }))}
      />
    </div>
  )
}

// ===================== 注册所有组件 =====================

registerWidget('Text', TextWidget)
registerWidget('Image', ImageWidget)
registerWidget('Button', ButtonWidget)
registerWidget('Divider', DividerWidget)
registerWidget('NavBar', NavBarWidget)
registerWidget('ProgressBar', ProgressBarWidget)
registerWidget('RichText', RichTextWidget)
registerWidget('Carousel', CarouselWidget)
registerWidget('Video', VideoWidget)
registerWidget('Input', InputWidget)
registerWidget('Select', SelectWidget)
registerWidget('Checkbox', CheckboxWidget)
registerWidget('Countdown', CountdownWidget)
registerWidget('Coupon', CouponWidget)
registerWidget('Lottery', LotteryWidget)
registerWidget('SmashEgg', SmashEggWidget)
registerWidget('Ranking', RankingWidget)
registerWidget('Modal', ModalWidget)
registerWidget('Container', ContainerWidget)
registerWidget('Spacer', SpacerWidget)
registerWidget('Grid', GridWidget)
registerWidget('Tabs', TabsWidget)
