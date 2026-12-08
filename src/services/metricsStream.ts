
import {
  BehaviorSubject,
  EMPTY,
  interval,
  map,
  share,
  switchMap,
} from 'rxjs'

import { createMetricGenerator } from './metricGenerator'

const UPDATE_INTERVAL = 1000

const generateMetrics = createMetricGenerator()

const isPaused$ = new BehaviorSubject(false)

export function setMetricsPaused(isPaused: boolean) {
  isPaused$.next(isPaused)
}

export const metrics$ = isPaused$.pipe(
  switchMap((isPaused) =>
    isPaused
      ? EMPTY
      : interval(UPDATE_INTERVAL).pipe(
          map(() => generateMetrics())
        )
  ),
  share()
)
