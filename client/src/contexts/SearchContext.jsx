import React, { createContext, useContext, useState } from 'react'
const SearchContext = createContext(null)
export const useSearch = () => useContext(SearchContext)
export function SearchProvider({ children }){
  const [term, setTerm] = useState('')
  return <SearchContext.Provider value={{ term, setTerm }}>{children}</SearchContext.Provider>
}