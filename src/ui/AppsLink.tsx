import { ChevronLeft } from 'lucide-react'
import { Link } from './bits'

/** Top-left link from the Brain Teasers screens back to the app launcher. */
export function AppsLink() {
  return (
    <Link to={{ name: 'apps' }} className="back tappable">
      <ChevronLeft aria-hidden="true" />
      Apps
    </Link>
  )
}
