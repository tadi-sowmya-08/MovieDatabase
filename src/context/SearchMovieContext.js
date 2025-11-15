import {createContext} from 'react'

const SearchMovieContext = createContext({
  searchResponse: {},
  onTriggerSearchQuery: () => {},
})

export default SearchMovieContext
