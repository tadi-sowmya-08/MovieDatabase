import {Link, withRouter} from 'react-router-dom'
import SearchMovieContext from '../../context/SearchMovieContext'
import './index.css'

const Navbar = props => {
  const renderSearchBar = () => (
    <SearchMovieContext.Consumer>
      {value => {
        const {onTriggerSearchingQuery, onChangeSearchInput} = value
        const {searchInput} = value

        const onChangeHandler = event => onChangeSearchInput(event.target.value)

        const onSearchHandler = event => {
          event.preventDefault()
          const {history} = props
          onTriggerSearchingQuery()
          history.push('/search')
        }

        return (
          <div className="search-bar-container">
            <input
              type="text"
              className="search-input"
              onChange={onChangeHandler}
              value={searchInput}
              placeholder="Search"
            />
            <button
              className="search-btn"
              type="button"
              onClick={onSearchHandler}
            >
              Search
            </button>
          </div>
        )
      }}
    </SearchMovieContext.Consumer>
  )

  return (
    <nav className="navbar-container">
      <div className="logo-container">
        <h1 className="page-logo">movieDB</h1>
      </div>

      <div className="nav-right-container">
        <ul className="nav-items-list">
          <li className="nav-item">
            <Link className="nav-link" to="/">
              Popular
            </Link>
          </li>
          <li className="nav-item">
            <Link className="nav-link" to="/top-rated">
              Top Rated
            </Link>
          </li>
          <li className="nav-item">
            <Link className="nav-link" to="/upcoming">
              Upcoming
            </Link>
          </li>
        </ul>

        {renderSearchBar()}
      </div>
    </nav>
  )
}

export default withRouter(Navbar)
