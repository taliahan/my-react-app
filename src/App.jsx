import { useMemo, useState } from 'react'
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import './App.css'

const ageGroups = [
  { key: 'age18to25', label: 'Ages 18–25' },
  { key: 'age26to34', label: 'Ages 26–34' },
  { key: 'age35to49', label: 'Ages 35–49' },
  { key: 'age50to64', label: 'Ages 50–64' },
]

const colors = {
  age18to25: '#2563eb',
  age26to34: '#7c3aed',
  age35to49: '#0ea5e9',
  age50to64: '#10b981',
}

const ageGroupLookup = Object.fromEntries(
  ageGroups.map((group) => [group.key, group]),
)

const industryData = [
  {
    industry: 'Accommodations & Food Services',
    age18to25: 25.8,
    age26to34: 19.0,
    age35to49: 10.1,
    age50to64: 7.0,
  },
  {
    industry: 'Construction',
    age18to25: 26.3,
    age26to34: 19.3,
    age35to49: 13.1,
    age50to64: 6.0,
  },
  {
    industry: 'Arts, Entertainment & Recreation',
    age18to25: 23.4,
    age26to34: 14.6,
    age35to49: 10.0,
    age50to64: 7.6,
  },
  {
    industry: 'Information',
    age18to25: 20.4,
    age26to34: 17.6,
    age35to49: 5.9,
    age50to64: 5.6,
  },
  {
    industry: 'Management & Support Services',
    age18to25: 23.0,
    age26to34: 18.1,
    age35to49: 8.1,
    age50to64: 4.2,
  },
  {
    industry: 'Retail Trade',
    age18to25: 19.1,
    age26to34: 13.2,
    age35to49: 7.9,
    age50to64: 5.0,
  },
  {
    industry: 'Other Services',
    age18to25: 19.4,
    age26to34: 13.8,
    age35to49: 8.7,
    age50to64: 5.0,
  },
  {
    industry: 'Wholesale Trade',
    age18to25: 23.4,
    age26to34: 15.4,
    age35to49: 8.8,
    age50to64: 4.2,
  },
  {
    industry: 'Professional, Scientific & Technical',
    age18to25: 19.5,
    age26to34: 12.9,
    age35to49: 6.8,
    age50to64: 4.5,
  },
  {
    industry: 'Real Estate & Leasing',
    age18to25: 21.7,
    age26to34: 14.1,
    age35to49: 8.5,
    age50to64: 6.1,
  },
  {
    industry: 'Mining',
    age18to25: 23.3,
    age26to34: 19.2,
    age35to49: 7.5,
    age50to64: null,
  },
  {
    industry: 'Finance & Insurance',
    age18to25: 20.4,
    age26to34: 12.1,
    age35to49: 8.1,
    age50to64: 4.8,
  },
  {
    industry: 'Manufacturing',
    age18to25: 19.8,
    age26to34: 13.9,
    age35to49: 8.1,
    age50to64: 5.2,
  },
  {
    industry: 'Transportation & Warehousing',
    age18to25: 21.2,
    age26to34: 13.6,
    age35to49: 8.1,
    age50to64: 5.7,
  },
  {
    industry: 'Agriculture, Forestry & Fishing',
    age18to25: 18.0,
    age26to34: 14.9,
    age35to49: 10.2,
    age50to64: 5.8,
  },
  {
    industry: 'Health Care & Social Assistance',
    age18to25: 13.9,
    age26to34: 8.7,
    age35to49: 4.6,
    age50to64: 2.3,
  },
  {
    industry: 'Public Administration',
    age18to25: 15.1,
    age26to34: 12.7,
    age35to49: 5.5,
    age50to64: 4.8,
  },
  {
    industry: 'Educational Services',
    age18to25: 14.0,
    age26to34: 9.5,
    age35to49: 5.5,
    age50to64: 2.2,
  },
  {
    industry: 'Utilities',
    age18to25: 20.4,
    age26to34: 17.5,
    age35to49: 12.9,
    age50to64: 6.1,
  },
]

const CustomTooltip = ({ active, payload, label, focusedGroup }) => {
  if (!active || !payload || payload.length === 0) {
    return null
  }

  const entries =
    focusedGroup === 'all'
      ? payload
          .map((entry) => ({
            key: entry.dataKey,
            label: ageGroupLookup[entry.dataKey]?.label,
            value: entry.value,
            color: entry.color || entry.fill,
          }))
          .filter((entry) => Boolean(entry.label))
      : payload.map((entry) => ({
          key: entry.dataKey,
          label: ageGroupLookup[entry.dataKey]?.label ?? 'Selected group',
          value: entry.value,
          color: entry.color || entry.fill,
        }))

  if (entries.length === 0) {
    return null
  }

  return (
    <div className="chart-tooltip">
      <p className="tooltip-title">{label}</p>
      <ul>
        {entries.map(({ key, label, value, color }) => (
          <li key={key}>
            <span className="swatch" style={{ backgroundColor: color }} />
            <span className="tooltip-label">{label}</span>
            <span className="tooltip-value">
              {typeof value === 'number' ? `${value.toFixed(1)}%` : 'Data suppressed'}
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}

function App() {
  const [focusedGroup, setFocusedGroup] = useState('all')

  const sortedData = useMemo(() => {
    if (focusedGroup === 'all') {
      return industryData
    }

    return [...industryData].sort((a, b) => {
      const valA = a[focusedGroup]
      const valB = b[focusedGroup]

      if (valA == null) return 1
      if (valB == null) return -1
      return valB - valA
    })
  }, [focusedGroup])

  const avgValue = useMemo(() => {
    if (focusedGroup === 'all') {
      return null
    }
    const values = industryData
      .map((item) => item[focusedGroup])
      .filter((value) => typeof value === 'number')

    if (!values.length) {
      return null
    }

    const average = values.reduce((sum, value) => sum + value, 0) / values.length
    return Number(average.toFixed(1))
  }, [focusedGroup])

  const leader = useMemo(() => {
    if (focusedGroup === 'all') {
      return null
    }

    const [top] = [...industryData]
      .filter((item) => typeof item[focusedGroup] === 'number')
      .sort((a, b) => b[focusedGroup] - a[focusedGroup])

    return top
      ? { industry: top.industry, value: top[focusedGroup] }
      : null
  }, [focusedGroup])

  const renderTooltip = (props) => (
    <CustomTooltip {...props} focusedGroup={focusedGroup} />
  )

  return (
    <main className="page">
      <header className="hero">
        <p className="eyebrow">SAMHSA | NSDUH 2008-2012</p>
        <h1>Substance use disorder rates by industry & age group</h1>
        <p className="lede">
          Combined National Survey on Drug Use and Health data show how past-year
          substance use disorder (SUD) affects full-time workers in 19 industries. Use the
          controls to reorder the chart by age group and spot the sectors with the most urgent needs.
        </p>
      </header>

      <section className="controls">
        <h2>Choose the focus</h2>
        <p>
          Toggle an age band to reorder industries by the highest SUD percentage. “All age bands”
          keeps the original industry order and displays all groups together.
        </p>
        <div className="control-buttons">
          <button
            type="button"
            className={focusedGroup === 'all' ? 'pill-button active' : 'pill-button'}
            onClick={() => setFocusedGroup('all')}
          >
            All age bands
          </button>
          {ageGroups.map(({ key, label }) => (
            <button
              key={key}
              type="button"
              className={focusedGroup === key ? 'pill-button active' : 'pill-button'}
              onClick={() => setFocusedGroup(key)}
            >
              {label}
            </button>
          ))}
        </div>
        {focusedGroup !== 'all' && (
          <div className="callout">
            {leader ? (
              <p>
                <strong>{leader.industry}</strong> has the highest reported rate for this age band at{' '}
                <span>{leader.value.toFixed(1)}%</span>.
              </p>
            ) : (
              <p>Data for this age band was suppressed in the source table.</p>
            )}
            {avgValue && (
              <p>
                Cross-industry average: <span>{avgValue}%</span>
              </p>
            )}
          </div>
        )}
      </section>

      <section className="chart-card">
        <ResponsiveContainer width="100%" height={620}>
          <BarChart
            data={sortedData}
            layout="vertical"
            margin={{ top: 24, right: 32, left: 160, bottom: 24 }}
            barCategoryGap="30%"
            barGap={focusedGroup === 'all' ? 8 : 2}
          >
            <CartesianGrid horizontal stroke="#e2e8f0" />
            <XAxis
              type="number"
              domain={[0, 30]}
              tickFormatter={(value) => `${value}%`}
              stroke="#cbd5f5"
              tick={{ fill: '#475569', fontSize: 12 }}
            />
            <YAxis
              type="category"
              dataKey="industry"
              width={150}
              tick={{ fill: '#0f172a', fontSize: 12 }}
            />
            <Tooltip content={renderTooltip} cursor={{ fill: '#f1f5f9' }} />
            {focusedGroup === 'all' ? (
              <>
                {ageGroups.map(({ key, label }) => (
                  <Bar
                    key={key}
                    dataKey={key}
                    name={label}
                    fill={colors[key]}
                    radius={[0, 4, 4, 0]}
                    barSize={14}
                  />
                ))}
                <Legend
                  verticalAlign="top"
                  align="left"
                  wrapperStyle={{ paddingBottom: 12 }}
                />
              </>
            ) : (
              <>
                <Bar
                  dataKey={focusedGroup}
                  name={ageGroupLookup[focusedGroup]?.label}
                  fill={colors[focusedGroup]}
                  radius={[0, 4, 4, 0]}
                  barSize={18}
                />
                {typeof avgValue === 'number' && (
                  <ReferenceLine
                    x={avgValue}
                    stroke="#0f172a"
                    strokeDasharray="6 4"
                    label={{
                      value: `Average ${avgValue}%`,
                      fill: '#0f172a',
                      position: 'top',
                    }}
                  />
                )}
              </>
            )}
          </BarChart>
        </ResponsiveContainer>
        <p className="chart-footnote">
          Source: SAMHSA, Short Report 1959. Values represent the share of full-time workers with a past-year
          substance use disorder within each industry and age group.
        </p>
      </section>

      <section className="insights">
        <h2>Key takeaways</h2>
        <ul>
          <li>
            The <strong>18–25 cohort consistently faces the highest risk</strong> in every industry,
            topping 25% in construction and hospitality roles.
          </li>
          <li>
            <strong>Health care, education, and public administration</strong> maintain the lowest SUD
            prevalence, even among younger workers.
          </li>
          <li>
            Data suppression (e.g., mining workers aged 50–64) highlights where small sample sizes limit
            statistical confidence.
          </li>
        </ul>
      </section>
    </main>
  )
}

export default App
