
import { useState, useEffect } from 'react'
import './App.css'
import Login from './Login'
import AdminDashboard from './AdminDashboard'

const categories = [
  'All',
  "Women's Rights",
  'Government Schemes',
  'Helplines',
  'Organizations'
]

const categoryNames = {
  Rights: "Women's Rights",
  Schemes: 'Government Schemes',
  Helplines: 'Helplines',
  Organizations: 'Organizations'
}

function App() {
  const [resources, setResources] = useState([])
  const [search, setSearch] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [page, setPage] = useState('home')

  // Check whether an admin token exists
  const [isLoggedIn, setIsLoggedIn] = useState(
    !!localStorage.getItem('token')
  )

  // Fetch resources from backend
  const fetchResources = async () => {
    try {
      setLoading(true)
      setError('')

      const response = await fetch(
        'https://women-support-portal-api.onrender.com/api/resources'
      )

      if (!response.ok) {
        throw new Error('Failed to load resources')
      }

      const data = await response.json()
      setResources(data)

    } catch (error) {
      setError('Unable to load resources. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchResources()
  }, [])

  // Search and category filtering
  const filteredResources = resources.filter((resource) => {
    const title = (resource.title || '').toLowerCase()
    const description = (resource.description || '').toLowerCase()
    const searchText = search.toLowerCase()

    const matchesSearch =
      title.includes(searchText) ||
      description.includes(searchText)

    const displayCategory = categoryNames[resource.category]

    const matchesCategory =
      selectedCategory === 'All' ||
      displayCategory === selectedCategory

    return matchesSearch && matchesCategory
  })

  // Admin login
  const handleLoginSuccess = () => {
    setIsLoggedIn(true)
    setPage('admin')
  }

  // Admin logout
  const handleLogout = () => {
    localStorage.removeItem('token')
    setIsLoggedIn(false)
    setPage('home')
  }

  // Login page
  if (page === 'login') {
    return (
      <Login
        onLoginSuccess={handleLoginSuccess}
        onBack={() => setPage('home')}
      />
    )
  }

  // Admin dashboard
  if (page === 'admin') {
    if (!isLoggedIn) {
      setPage('login')
      return null
    }

    return (
      <>
        <button onClick={handleLogout}>
          Logout
        </button>

        <AdminDashboard />
      </>
    )
  }

  // Home page
  return (
    <div className="app">

      <header>
        <h2>Women Support & Awareness Portal</h2>

        <nav>
          <a href="#home">Home</a>
          <a href="#resources">Women's Rights</a>
          <a href="#resources">Government Schemes</a>
          <a href="#resources">Helplines</a>
          <a href="#resources">Organizations</a>

          <button onClick={() => setPage('login')}>
            Admin Login
          </button>
        </nav>
      </header>

      <main className="hero" id="home">
        <h1>
          Empowering Women Through Awareness and Support
        </h1>

        <p>
          Discover women's rights, government schemes, helplines,
          and support organizations in one place.
        </p>

        <button
          onClick={() =>
            document.getElementById('resources')?.scrollIntoView({
              behavior: 'smooth'
            })
          }
        >
          Explore Resources
        </button>
      </main>

      <section id="resources">
        <h2>Explore Our Resources</h2>

        <input
          type="text"
          placeholder="Search resources..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <div className="filters">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={
                selectedCategory === category ? 'active' : ''
              }
            >
              {category}
            </button>
          ))}
        </div>

        <div className="resource-grid">

          {loading ? (
            <p>Loading resources...</p>

          ) : error ? (
            <p>{error}</p>

          ) : filteredResources.length > 0 ? (

            filteredResources.map((resource) => (
              <article key={resource._id}>
                <h3>{resource.title}</h3>

                <p>{resource.description}</p>

                <small>
                  {categoryNames[resource.category] || resource.category}
                </small>

                {resource.contact && (
                  <p>Contact: {resource.contact}</p>
                )}

                {resource.link && (
                  <p>
                    <a
                      href={resource.link}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Learn More
                    </a>
                  </p>
                )}
              </article>
            ))

          ) : (
            <p>No resources found.</p>
          )}

        </div>
      </section>

      <footer>
        <p>© 2026 Women Support & Awareness Portal</p>
      </footer>

    </div>
  )
}

export default App
