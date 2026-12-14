import { ChevronRight, Grid2x2, PencilLine } from 'lucide-react'
import type { ReactNode } from 'react'
import { longDate } from '../core/dates'
import type { Score } from '../core/score'
import { DISPLAY_NAME, PEOPLE, numberedTitle, type Teaser } from '../core/teaser'
import { Link } from './bits'

/** One app on the launcher. To add an app, add a card here (and its files under its own folder). */
function AppCard(props: { icon: ReactNode; name: string; blurb: string; children?: ReactNode }) {
  return (
    <>
      <span className="app-card__icon" aria-hidden="true">
        {props.icon}
      </span>
      <span className="app-card__body">
        <span className="app-card__name">{props.name}</span>
        <span className="app-card__blurb">{props.blurb}</span>
        {props.children}
      </span>
      <ChevronRight className="app-card__chev" aria-hidden="true" />
    </>
  )
}

/** The first screen: one big button per app. */
export function LauncherScreen(props: { current: Teaser | null; score: Score; today: string }) {
  const { current, score } = props
  return (
    <main className="screen screen--apps">
      <p className="apps__date">{longDate(props.today)}</p>
      <h1 className="screen__title">Puzzles</h1>
      <ul className="apps" role="list">
        <li>
          <Link to={{ name: 'home' }} className="app-card app-card--teasers tappable">
            <AppCard icon={<PencilLine />} name="Brain Teasers" blurb={current ? numberedTitle(current) : 'Nothing open right now'}>
              <span className="app-card__score">
                {PEOPLE.map((person) => (
                  <span key={person} className={`name name--${person}`}>
                    {DISPLAY_NAME[person]} {score[person]}
                  </span>
                ))}
              </span>
            </AppCard>
          </Link>
        </li>
        <li>
          {/* The LinkedIn games are a separate page (linkedin/app, built into ./games/). */}
          <a href="./games/" className="app-card app-card--games tappable">
            <AppCard icon={<Grid2x2 />} name="LinkedIn Games" blurb="Queens · Tango · Zip · Patches" />
          </a>
        </li>
      </ul>
    </main>
  )
}
