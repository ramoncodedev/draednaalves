import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { scrollToId } from '../hooks/useLenis'
import ContourField from './ContourField'

export function Arrow({ dir = 'right' }) {
  const rot = dir === 'up-right' ? -45 : 0
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true" style={{ transform: `rotate(${rot}deg)` }}>
      <path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function Button({ href, onClick, children, variant = 'solid', external = false }) {
  const props = external ? { target: '_blank', rel: 'noopener noreferrer' } : {}
  return (
    <a className={`btn btn--${variant}`} href={href} onClick={onClick} {...props}>
      <span>{children}</span>
      <span className="btn__dot">
        <Arrow />
      </span>
    </a>
  )
}

export function AnchorButton({ to, children, variant = 'ghost' }) {
  return (
    <Button
      href={`#${to}`}
      variant={variant}
      onClick={(e) => {
        e.preventDefault()
        scrollToId(to)
      }}
    >
      {children}
    </Button>
  )
}

export function SectionHead({ n, label }) {
  return (
    <div className="shead mono">
      <span>({n})</span>
      <span>{label}</span>
    </div>
  )
}

export function Reveal({ children, delay = 0, y = 28, as = 'div', className = '', ...rest }) {
  const reduce = useReducedMotion()
  const Tag = motion[as]
  return (
    <Tag
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
      {...rest}
    >
      {children}
    </Tag>
  )
}

/** Foto com fallback elegante (linhas topográficas) enquanto a imagem real não existe. */
export function Photo({ src, alt, position = '50% 25%', className = '', hint }) {
  const [ok, setOk] = useState(true)
  if (!ok) {
    return (
      <div className={`photo photo--empty ${className}`} role="img" aria-label={alt}>
        <span className="mono">{hint || src.replace('/images/', '')}</span>
      </div>
    )
  }
  return (
    <img
      className={`photo ${className}`}
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setOk(false)}
      style={{ objectPosition: position }}
    />
  )
}

/** Painel arredondado: foto em tela cheia + linhas 3D por cima. Sem foto, vira o campo 3D opaco. */
export function PhotoPanel({ src, alt, position = '50% 20%', density = 9, className = '', children, colors }) {
  const [state, setState] = useState('loading')
  return (
    <div className={`ppanel ${state === 'ok' ? 'has-photo' : ''} ${className}`}>
      <ContourField density={density} overlay={state === 'ok'} colors={colors} />
      <img
        src={src}
        alt={state === 'ok' ? alt : ''}
        onLoad={() => setState('ok')}
        onError={() => setState('none')}
        style={{ objectPosition: position, opacity: state === 'ok' ? 1 : 0 }}
      />
      {state === 'none' && <span className="ppanel__hint mono">foto: public{src}</span>}
      {children}
    </div>
  )
}
