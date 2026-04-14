// // 1st working version

// import { useState } from 'react';

// export function SearchBar({ onSearch }) {
//   const [city, setCity] = useState('');

//   function handleSubmit(e) {
//     e.preventDefault();
//     if (city.trim()) onSearch(city.trim());
//   }

//   return (
//     <form onSubmit={handleSubmit} style={{ display: 'flex', gap: '8px' }}>
//       <input
//         type="text"
//         placeholder="Enter city name..."
//         value={city}
//         onChange={(e) => setCity(e.target.value)}
//         style={{ flex: 1, padding: '10px 14px', borderRadius: '8px',
//           border: '1px solid #334155', background: '#1e293b', color: '#f1f5f9', fontSize: '15px' }}
//       />
//       <button type="submit"
//         style={{ padding: '10px 20px', borderRadius: '8px', background: '#3b82f6',
//           color: '#fff', border: 'none', cursor: 'pointer', fontSize: '15px' }}>
//         Search
//       </button>
//     </form>
//   );
// }

// 2nd working version

import { useState } from 'react'

function SearchBox({ onSearch, onUseLocation }) {
  const [input, setInput] = useState('')

  const handleSubmit = () => {
    onSearch(input)
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      onSearch(input)
    }
  }

  return (
    <div className="search-wrapper">
      <div className="search-box">
        <input
          type="text"
          placeholder="Enter city name"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
        />
        <button onClick={handleSubmit}>Search</button>
      </div>

      <button className="location-btn" onClick={onUseLocation}>
        Use My Location
      </button>
    </div>
  )
}

export default SearchBox