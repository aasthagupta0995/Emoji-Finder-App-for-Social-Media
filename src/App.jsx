import React from 'react'
import { emojiList } from './emojis'
import './App.css'

const App = () => {
  const [emojis, setEmojis] = React.useState(emojiList)
  const [searchTerm, setSearchTerm] = React.useState('')

  const handleSearch = (event) => {
    const term = event.target.value.toLowerCase()
    setSearchTerm(term)
    
    if (term === '') {
      setEmojis(emojiList)
    } else {
      const filteredEmojis = emojiList.filter(emoji =>
        emoji.name.toLowerCase().includes(term) ||
        emoji.keywords.some(keyword => keyword.toLowerCase().includes(term))
      )
      setEmojis(filteredEmojis)
    }
  }

  const copyToClipboard = (emoji) => {
    navigator.clipboard.writeText(emoji.emoji)
    // Optional: Add a toast notification here
  }
  
  return (
    <div className="app">
      <header className="header">
        <h1 className="title">Emoji Finder</h1>
        {/* <p className="subtitle">Discover the perfect emoji for every moment</p> */}
      </header>
      
      <div className="search-container">
        <input 
          type="text" 
          className="search-input"
          onChange={handleSearch} 
          placeholder="Search emojis by name or keyword..." 
          value={searchTerm}
        />
      </div>
      
      <div className="emoji-container">
        {emojis.length > 0 ? (
          <>
            <div className="results-count">
              {emojis.length} emoji{emojis.length !== 1 ? 's' : ''} found
            </div>
            <div className="emoji-grid">
              {emojis.map((emoji, index) => (
                <div 
                  key={index} 
                  className="emoji-card"
                  onClick={() => copyToClipboard(emoji)}
                  title="Click to copy emoji"
                >
                  <span className="emoji-symbol">{emoji.emoji}</span>
                  <div className="emoji-info">
                    <div className="emoji-name">{emoji.name}</div>
                    {/* <div className="emoji-keywords">{emoji.keywords.join(', ')}</div> */}
                  </div>
                </div>
              ))}
            </div>
          </>
        ) : (
          <div className="no-results">
            <div className="no-results-emoji">🔍</div>
            <div className="no-results-text">No emojis found for "{searchTerm}"</div>
          </div>
        )}
      </div>
    </div>
  )
}
   
export default App