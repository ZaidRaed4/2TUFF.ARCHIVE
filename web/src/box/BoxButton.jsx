import { useBox } from './BoxContext.jsx'
import './box.css'

export default function BoxButton({ className = '' }) {
  const box = useBox()
  return (
    <button type="button" className={`box-button ${className}`} onClick={() => box.setOpen(true)}>
      YOUR BOX
      <b key={box.count} className={box.count ? 'is-full' : ''}>
        {box.count}
      </b>
    </button>
  )
}
