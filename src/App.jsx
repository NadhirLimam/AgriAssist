import { useEffect, useMemo, useState } from 'react'
import './App.css'

function Icon({ name, className = '' }) {
  const icons = {
    sprout: (
      <path d="M6 17c5 0 7-4 7-8 0-2-1-4-3-5-1 3-4 4-7 4v2c2 0 4-1 6-2-1 3-3 5-6 5v4h3zm7-5c2 0 4-1 5-3-3-1-5-3-6-6-2 1-3 3-3 5 0 2 2 4 4 4z" />
    ),
    home: (
      <path d="M3 10.5L12 3l9 7.5M6 9.5V20h12V9.5" />
    ),
    camera: (
      <>
        <path d="M4 8h4l2-3h4l2 3h4v11H4z" />
        <circle cx="12" cy="13.5" r="3.5" />
      </>
    ),
    farm: (
      <>
        <path d="M12 20V10" />
        <path d="M12 11c4 0 6-3 6-6-3 0-6 2-6 6z" />
        <path d="M12 14c-4 0-6-3-6-6 3 0 6 2 6 6z" />
      </>
    ),
    weather: (
      <>
        <path d="M7 16h8a4 4 0 0 0 0-8 5.5 5.5 0 0 0-10-1A3.5 3.5 0 0 0 7 16z" />
        <path d="M18 6l1.2 1.2M20 10h1.8M18 14l1.2-1.2" />
      </>
    ),
    help: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M9.7 9.4a2.7 2.7 0 1 1 4.6 1.9c-.8.7-1.6 1.2-1.6 2.4" />
        <circle cx="12" cy="16.7" r=".7" fill="currentColor" stroke="none" />
      </>
    ),
    warning: (
      <>
        <path d="M12 3l9 16H3z" />
        <path d="M12 8v5" />
        <circle cx="12" cy="15.5" r=".8" fill="currentColor" stroke="none" />
      </>
    ),
    coin: (
      <>
        <ellipse cx="12" cy="8" rx="6" ry="3" />
        <path d="M6 8v5c0 1.7 2.7 3 6 3s6-1.3 6-3V8" />
      </>
    ),
    plot: (
      <>
        <path d="M3 7h18" />
        <path d="M3 12h18" />
        <path d="M3 17h18" />
        <path d="M8 4v16M16 4v16" />
      </>
    ),
    chat: (
      <path d="M4 5h16v10H8l-4 4z" />
    ),
    wheat: (
      <>
        <path d="M12 4v16" />
        <path d="M12 8c-2 0-3-2-3-3M12 10c2 0 3-2 3-3M12 12c-2 0-3-2-3-3M12 14c2 0 3-2 3-3" />
      </>
    ),
  }

  return (
    <svg
      className={`icon ${className}`.trim()}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {icons[name] ?? icons.sprout}
    </svg>
  )
}

function App() {
  const [language, setLanguage] = useState('EN')
  const [activeNav, setActiveNav] = useState('home')
  const [displayScore, setDisplayScore] = useState(78)
  const [banner, setBanner] = useState('Farm overview is up to date.')

  const pageContent = {
    home: {
      title: 'Farm dashboard',
      subtitle: 'A calmer, clearer overview of your farm operations.',
      score: 78,
      scoreLabel: 'Overall crop condition',
      weather: {
        title: 'Weather',
        temperature: '31°C',
        humidity: '68%',
        wind: '13 km/h',
        alert: 'High disease pressure expected later this week',
      },
      stats: [
        { label: 'Scans this week', value: '14', icon: 'camera' },
        { label: 'Detected issues', value: '5', icon: 'warning' },
        { label: 'Estimated savings', value: '$240', icon: 'coin' },
        { label: 'Fields monitored', value: '9', icon: 'plot' },
      ],
      chartTitle: 'Water saved this week vs last week',
      chartBars: [48, 60, 52, 72, 66, 78, 84, 76],
      recentScans: [
        { crop: 'Tomato', issue: 'resolved', issueLabel: 'resolved', date: 'Apr 26' },
        { crop: 'Potato', issue: 'monitoring', issueLabel: 'monitoring', date: 'Apr 25' },
        { crop: 'Wheat', issue: 'untreated', issueLabel: 'untreated', date: 'Apr 24' },
        { crop: 'Cucumber', issue: 'resolved', issueLabel: 'resolved', date: 'Apr 23' },
      ],
      planTitle: 'Irrigation plan',
      irrigationPlan: [
        { field: 'North field', time: '07:30', status: 'running' },
        { field: 'Greenhouse A', time: '09:00', status: 'pending' },
        { field: 'Olive zone', time: '16:15', status: 'pending' },
      ],
      marketTitle: 'Market snapshot',
      marketPrices: [
        { crop: 'Tomato', value: '$1.90/kg', trend: 'up', trendLabel: 'up' },
        { crop: 'Potato', value: '$1.25/kg', trend: 'stable', trendLabel: 'stable' },
        { crop: 'Wheat', value: '$0.74/kg', trend: 'down', trendLabel: 'down' },
      ],
    },
    scan: {
      title: 'Scan crops',
      subtitle: 'Launch a crop scan and review the latest detections.',
      score: 71,
      scoreLabel: 'Scan confidence',
      weather: {
        title: 'Latest scan',
        temperature: 'Leaf spot risk',
        humidity: 'Confidence 87%',
        wind: '2 plots need review',
        alert: 'Two new symptoms were flagged for follow-up',
      },
      stats: [
        { label: 'Scans queued', value: '3', icon: 'camera' },
        { label: 'Critical cases', value: '2', icon: 'warning' },
        { label: 'Treatment cost', value: '$96', icon: 'coin' },
        { label: 'Plots reviewed', value: '6', icon: 'plot' },
      ],
      chartTitle: 'Scan activity over the last 8 days',
      chartBars: [24, 38, 56, 62, 58, 74, 64, 82],
      recentScans: [
        { crop: 'Pepper', issue: 'monitoring', issueLabel: 'monitoring', date: 'Today' },
        { crop: 'Tomato', issue: 'untreated', issueLabel: 'untreated', date: 'Today' },
        { crop: 'Lettuce', issue: 'resolved', issueLabel: 'resolved', date: 'Yesterday' },
        { crop: 'Bean', issue: 'resolved', issueLabel: 'resolved', date: 'Yesterday' },
      ],
      planTitle: 'Recommended actions',
      irrigationPlan: [
        { field: 'Tunnel 2', time: '08:15', status: 'rescan' },
        { field: 'South beds', time: '11:45', status: 'spray' },
        { field: 'Herb block', time: '15:30', status: 'inspect' },
      ],
      marketTitle: 'Input cost watch',
      marketPrices: [
        { crop: 'Copper mix', value: '$14.00/L', trend: 'up', trendLabel: 'up' },
        { crop: 'Neem oil', value: '$11.25/L', trend: 'stable', trendLabel: 'stable' },
        { crop: 'Bio soap', value: '$7.40/L', trend: 'down', trendLabel: 'down' },
      ],
    },
    farm: {
      title: 'Farm operations',
      subtitle: 'Track field work, irrigation, and current priorities.',
      score: 84,
      scoreLabel: 'Operations readiness',
      weather: {
        title: 'Today on the farm',
        temperature: '4 teams active',
        humidity: 'Irrigation 72% done',
        wind: 'Harvest starts at 17:00',
        alert: 'One irrigation line still needs maintenance',
      },
      stats: [
        { label: 'Tasks due today', value: '11', icon: 'camera' },
        { label: 'Blocked tasks', value: '1', icon: 'warning' },
        { label: 'Fuel saved', value: '$52', icon: 'coin' },
        { label: 'Active zones', value: '7', icon: 'plot' },
      ],
      chartTitle: 'Weekly field activity',
      chartBars: [44, 49, 61, 66, 74, 81, 77, 69],
      recentScans: [
        { crop: 'North orchard', issue: 'resolved', issueLabel: 'cleared', date: '09:20' },
        { crop: 'Greenhouse A', issue: 'monitoring', issueLabel: 'watching', date: '10:45' },
        { crop: 'East field', issue: 'resolved', issueLabel: 'done', date: '12:10' },
        { crop: 'Irrigation line 3', issue: 'untreated', issueLabel: 'open', date: '14:00' },
      ],
      planTitle: 'Shift plan',
      irrigationPlan: [
        { field: 'Packing station', time: '08:00', status: 'staffed' },
        { field: 'North field', time: '13:00', status: 'watering' },
        { field: 'West plot', time: '17:00', status: 'harvest' },
      ],
      marketTitle: 'Field notes',
      marketPrices: [
        { crop: 'Soil moisture', value: '61%', trend: 'up', trendLabel: 'improving' },
        { crop: 'Machine uptime', value: '93%', trend: 'stable', trendLabel: 'steady' },
        { crop: 'Labor load', value: '78%', trend: 'down', trendLabel: 'easing' },
      ],
    },
    weather: {
      title: 'Weather center',
      subtitle: 'Use current conditions to plan irrigation and disease control.',
      score: 65,
      scoreLabel: 'Weather stability',
      weather: {
        title: 'Conditions',
        temperature: '31°C',
        humidity: 'Humidity 68%',
        wind: 'Wind 13 km/h',
        alert: 'Warm, humid air may increase fungus pressure overnight',
      },
      stats: [
        { label: 'Rain chance', value: '18%', icon: 'weather' },
        { label: 'Disease alerts', value: '3', icon: 'warning' },
        { label: 'Sun hours', value: '9.4h', icon: 'coin' },
        { label: 'Fields affected', value: '4', icon: 'plot' },
      ],
      chartTitle: 'Forecast trend',
      chartBars: [36, 42, 46, 58, 64, 55, 49, 43],
      recentScans: [
        { crop: 'Morning forecast', issue: 'monitoring', issueLabel: 'humid', date: '06:00' },
        { crop: 'Noon heat', issue: 'untreated', issueLabel: 'hot', date: '12:00' },
        { crop: 'Evening wind', issue: 'resolved', issueLabel: 'mild', date: '18:00' },
        { crop: 'Night dew', issue: 'monitoring', issueLabel: 'watch', date: '22:00' },
      ],
      planTitle: 'Weather actions',
      irrigationPlan: [
        { field: 'Ventilation', time: '07:00', status: 'open early' },
        { field: 'Spraying', time: '18:30', status: 'delay' },
        { field: 'Drip lines', time: '20:00', status: 'reduce' },
      ],
      marketTitle: 'Forecast signals',
      marketPrices: [
        { crop: 'Heat stress', value: 'Moderate', trend: 'up', trendLabel: 'rising' },
        { crop: 'Mildew risk', value: 'High', trend: 'up', trendLabel: 'rising' },
        { crop: 'Wind impact', value: 'Low', trend: 'stable', trendLabel: 'steady' },
      ],
    },
    help: {
      title: 'Help and guidance',
      subtitle: 'Find the next best action quickly without leaving the dashboard.',
      score: 89,
      scoreLabel: 'Guidance coverage',
      weather: {
        title: 'Assistant status',
        temperature: '4 tips ready',
        humidity: '2 urgent reminders',
        wind: '1 expert note',
        alert: 'Check the tomato treatment note before the evening round',
      },
      stats: [
        { label: 'Open questions', value: '4', icon: 'help' },
        { label: 'Urgent reminders', value: '2', icon: 'warning' },
        { label: 'Money-saving tips', value: '7', icon: 'coin' },
        { label: 'Guides available', value: '15', icon: 'plot' },
      ],
      chartTitle: 'Guidance usage this week',
      chartBars: [20, 29, 34, 40, 56, 63, 72, 68],
      recentScans: [
        { crop: 'Tomato blight guide', issue: 'resolved', issueLabel: 'read', date: 'Today' },
        { crop: 'Irrigation checklist', issue: 'monitoring', issueLabel: 'saved', date: 'Today' },
        { crop: 'Weather response tips', issue: 'resolved', issueLabel: 'used', date: 'Yesterday' },
        { crop: 'Market pricing note', issue: 'monitoring', issueLabel: 'review', date: 'Yesterday' },
      ],
      planTitle: 'Suggested next steps',
      irrigationPlan: [
        { field: 'Run a crop scan', time: 'Now', status: 'recommended' },
        { field: 'Review weather risk', time: '15 min', status: 'recommended' },
        { field: 'Plan treatment', time: '30 min', status: 'optional' },
      ],
      marketTitle: 'Quick answers',
      marketPrices: [
        { crop: 'What should I scan?', value: 'Tomatoes', trend: 'up', trendLabel: 'priority' },
        { crop: 'What needs water?', value: 'North field', trend: 'stable', trendLabel: 'today' },
        { crop: 'What can wait?', value: 'Olive zone', trend: 'down', trendLabel: 'later' },
      ],
    },
  }

  const page = pageContent[activeNav]

  const navItems = [
    { id: 'home', icon: 'home', label: 'Home' },
    { id: 'scan', icon: 'camera', label: 'Scan' },
    { id: 'farm', icon: 'farm', label: 'Farm' },
    { id: 'weather', icon: 'weather', label: 'Weather' },
    { id: 'help', icon: 'help', label: 'Help' },
  ]

  const languageOptions = ['EN', 'FR', 'AR']

  const heroActions = useMemo(
    () => ({
      home: {
        primary: { label: 'Run crop scan', target: 'scan', message: 'Scan workspace opened.' },
        secondary: { label: 'Open assistant', target: 'help', message: 'Assistant guidance opened.' },
      },
      scan: {
        primary: { label: 'Start new scan', target: 'scan', message: 'New scan started for the next plot.' },
        secondary: { label: 'Review farm tasks', target: 'farm', message: 'Switched to farm operations.' },
      },
      farm: {
        primary: { label: 'Open irrigation plan', target: 'farm', message: 'Irrigation plan highlighted.' },
        secondary: { label: 'Check weather risk', target: 'weather', message: 'Weather center opened.' },
      },
      weather: {
        primary: { label: 'Adjust irrigation', target: 'farm', message: 'Farm operations opened for irrigation changes.' },
        secondary: { label: 'View crop help', target: 'help', message: 'Guidance page opened.' },
      },
      help: {
        primary: { label: 'Ask for guidance', target: 'help', message: 'Latest guidance is ready below.' },
        secondary: { label: 'Go to dashboard', target: 'home', message: 'Returned to the main dashboard.' },
      },
    }),
    [],
  )

  useEffect(() => {
    const target = page.score
    setDisplayScore((current) => {
      if (current === target) {
        return current
      }
      return current
    })

    const timer = window.setInterval(() => {
      setDisplayScore((current) => {
        if (current === target) {
          window.clearInterval(timer)
          return current
        }

        const step = current < target ? 1 : -1
        return current + step
      })
    }, 18)

    return () => window.clearInterval(timer)
  }, [page.score])

  useEffect(() => {
    const pageNames = {
      home: 'Dashboard',
      scan: 'Scan center',
      farm: 'Farm operations',
      weather: 'Weather center',
      help: 'Help center',
    }

    setBanner(`${pageNames[activeNav]} ready.`)
  }, [activeNav])

  const handleNavigate = (nextPage) => {
    setActiveNav(nextPage)
  }

  const handleHeroAction = (action) => {
    setBanner(action.message)
    setActiveNav(action.target)
  }

  return (
    <div className="app-shell">
      <header className="top-bar">
        <div className="logo-wrap" aria-label="AgriAssist logo">
          <Icon name="sprout" className="logo-icon" />
          <span className="logo-text">AgriAssist</span>
        </div>

        <div className="top-actions">
          <div className="welcome-chip">Welcome back, Ahmed</div>

          <div className="lang-pill" role="group" aria-label="Language selector">
            {languageOptions.map((item) => (
              <button
                key={item}
                type="button"
                className={`lang-option ${language === item ? 'is-active' : ''}`}
                onClick={() => setLanguage(item)}
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      </header>

      <div className="dashboard-layout">
        <nav className="side-nav" aria-label="Main navigation">
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              className={activeNav === item.id ? 'nav-item active' : 'nav-item'}
              onClick={() => handleNavigate(item.id)}
            >
              <Icon name={item.icon} className="nav-icon" />
              <span>{item.label}</span>
            </button>
          ))}
        </nav>

        <main className="main-content">
          <section className="hero-row">
            <div>
              <h1>{page.title}</h1>
              <p>{page.subtitle}</p>
            </div>

            <div className="hero-actions">
              <button
                type="button"
                className="action-btn primary-action"
                onClick={() => handleHeroAction(heroActions[activeNav].primary)}
              >
                <Icon name="camera" className="btn-icon" />
                <strong>{heroActions[activeNav].primary.label}</strong>
              </button>
              <button
                type="button"
                className="action-btn secondary-action"
                onClick={() => handleHeroAction(heroActions[activeNav].secondary)}
              >
                <Icon name="chat" className="btn-icon" />
                <span>{heroActions[activeNav].secondary.label}</span>
              </button>
            </div>
          </section>

          <section className="banner-row" aria-live="polite">
            <div className="banner-card">
              <Icon name="help" className="banner-icon" />
              <span>{banner}</span>
            </div>
          </section>

          <section className="stats-row">
            {page.stats.map((item) => (
              <article key={item.label} className="stat-card">
                <p className="stat-label">{item.label}</p>
                <p className="stat-value">
                  <Icon name={item.icon} className="stat-icon" /> {item.value}
                </p>
              </article>
            ))}
          </section>

          <section className="widget-grid">
            <article className="weather-card widget weather-widget" aria-label="Weather overview">
              <h2>{page.weather.title}</h2>
              <div className="weather-main">
                <div className="weather-left">
                  <p className="weather-reading">{page.weather.temperature}</p>
                  <p>{page.weather.humidity}</p>
                  <p>{page.weather.wind}</p>
                </div>
                <div className="weather-right" aria-hidden="true">
                  <Icon name="weather" className="weather-icon" />
                </div>
              </div>

              <div className="weather-alert">{page.weather.alert}</div>
            </article>

            <article className="widget health-widget">
              <h2>Health score</h2>
              <div className="health-score-wrap">
                <div className="progress-ring" style={{ '--score': `${displayScore}%` }}>
                  <div className="ring-inner">{displayScore}%</div>
                </div>
                <p className="health-label">{page.scoreLabel}</p>
              </div>
            </article>

            <article className="widget mini-chart">
              <h2>{page.chartTitle}</h2>
              <div className="bars" aria-hidden="true">
                {page.chartBars.map((value, index) => (
                  <div key={value + index} className="bar-column">
                    <div className="bar-fill" style={{ height: `${value}%` }}></div>
                    <span className="axis-label">D{index + 1}</span>
                  </div>
                ))}
              </div>
            </article>

            <section className="widget activity-feed">
              <h2>Recent activity</h2>
              <ul>
                {page.recentScans.map((scan) => (
                  <li key={`${scan.crop}-${scan.date}`}>
                    <span className="activity-crop">
                      <Icon name="wheat" className="inline-icon" /> {scan.crop}
                    </span>
                    <span className={`status-tag ${scan.issue}`}>{scan.issueLabel}</span>
                    <span className="activity-date">{scan.date}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="widget plan-widget">
              <h2>{page.planTitle}</h2>
              <ul>
                {page.irrigationPlan.map((item) => (
                  <li key={`${item.field}-${item.time}`}>
                    <span className="plan-field">{item.field}</span>
                    <span className="plan-time">{item.time}</span>
                    <span className="plan-status">{item.status}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="widget market-widget">
              <h2>{page.marketTitle}</h2>
              <ul>
                {page.marketPrices.map((item) => (
                  <li key={item.crop}>
                    <span>{item.crop}</span>
                    <span>{item.value}</span>
                    <span className={`trend ${item.trend}`}>{item.trendLabel}</span>
                  </li>
                ))}
              </ul>
            </section>
          </section>
        </main>
      </div>
    </div>
  )
}

export default App
