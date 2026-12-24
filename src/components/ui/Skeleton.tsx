import type { CSSProperties } from 'react'
import './Skeleton.css'

export interface SkeletonProps {
  width?: CSSProperties['width']
  height?: CSSProperties['height']
}

export function Skeleton({
  width = '100%',
  height = '1rem',
}: SkeletonProps) {
  return (
    <span
      className="ui-skeleton"
      aria-hidden="true"
      style={{ width, height }}
    />
  )
}