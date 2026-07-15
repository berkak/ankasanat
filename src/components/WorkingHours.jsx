import { WORKING_HOURS } from '../constants/contact'
import './WorkingHours.css'

export default function WorkingHours({ compact = false }) {
  return (
    <ul className={`working-hours ${compact ? 'working-hours--compact' : ''}`}>
      {WORKING_HOURS.map(({ day, hours }) => (
        <li key={day} className={hours === 'Kapalı' ? 'working-hours__closed' : ''}>
          <span>{day}</span>
          <span>{hours}</span>
        </li>
      ))}
    </ul>
  )
}
