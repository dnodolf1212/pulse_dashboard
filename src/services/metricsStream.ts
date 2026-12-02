
import { interval, map, share } from 'rxjs'
import { createMetricGenerator } from './metricGenerator'

const UPDATE_INTERVAL = 1000

const generateMetrics = createMetricGenerator()

export const metrics$ = interval(UPDATE_INTERVAL).pipe(
  map(() => generateMetrics()),
  share()
)
