# Xinverse Pro 🎬⚽

A sleek, responsive web app for anime enthusiasts to browse, stream, and download their favorite shows and movies with integrated sports highlights.

## Features

### 🎥 Anime Section
- **Browse & Search**: Search anime movies and series with real-time results
- **Advanced Filters**: Filter by genre, year, and rating
- **Multiple Sources**: Get content from FZMovies, Nkiri, and Movie databases
- **Detailed Info**: View synopses, ratings, and release years
- **Streaming**: Built-in video player with playback controls
- **Automatic Subtitles**: Fetch and display subtitles automatically while streaming
- **Downloads**: Download movies with multiple resolution options (720p, 1080p, 4K)
- **Smart Subtitle Downloads**: Subtitles automatically download with movies

### 📝 User Accounts
- **Login & Register**: Simple authentication system
- **Watchlist**: Save favorite anime for later
- **Watch History**: Track what you've watched
- **Persistent Storage**: Data saved locally in browser

### ⚽ Sports Section
- **Live Highlights**: Watch latest soccer highlights
- **League Standings**: View real-time standings for various leagues
- **Team Stats**: Position, wins, losses, goals, and points

### 🎨 UI/UX
- **Dark/Light Theme**: Toggle between themes
- **Responsive Design**: Optimized for mobile, tablet, and desktop
- **Smooth Animations**: Engaging transitions and effects
- **Intuitive Navigation**: Easy to navigate menu system

## Tech Stack

- **Frontend**: HTML5, CSS3, JavaScript (Vanilla)
- **APIs**:
  - [davidcyril APIs](https://apis.davidcyril.name.ng) - Movies, downloads, subtitles, sports
- **Storage**: LocalStorage for user data
- **Styling**: CSS Grid and Flexbox

## API Endpoints Used

### Anime
- `fzmovies-latest` - Get latest anime/movies
- `nkiri-latest` - Get latest from Nkiri source
- `fzmovies-search` - Search FZMovies
- `nkiri-search` - Search Nkiri
- `movie-search` - General movie search

### Downloads
- `fzmovies-download` - FZMovies download links
- `nkiri-download` - Nkiri download links
- `movie-download` - General movie downloads

### Subtitles
- `subdl-info` - Get subtitle information
- `subdl-download` - Download subtitles

### Sports
- `sports-highlights` - Latest sports highlights
- `soccer-standings` - Soccer league standings

## Getting Started

### Local Setup
1. Clone the repository:
```bash
git clone https://github.com/kelin132/Xinverse-pro.git
cd Xinverse-pro
```

2. Open in your browser:
```bash
# Simply open index.html in your browser
open index.html
# or
start index.html
```

### No Build Process Required
This is a pure frontend application with no build steps. Just open `index.html` in your browser!

## Usage

### Searching Anime
1. Click on the search bar in the Anime section
2. Type your search query
3. Click the "Search" button or press Enter
4. Browse results and click on a movie to view details

### Streaming
1. Click "View Details" on any anime card
2. Click the "Stream Now" button
3. The video player will open with subtitle options
4. Select subtitles from the dropdown to enable them

### Downloading
1. In the movie details, click "Download"
2. Choose your desired resolution from available sources
3. Click the download button
4. Subtitles will automatically download alongside the video

### Managing Watchlist
1. Log in or register an account
2. Click "Add to Watchlist" on any movie
3. Visit the Watchlist section to see your saved anime
4. Remove items by clicking the "Remove" button

### Watching Sports
1. Navigate to the Sports section
2. View highlights or standings
3. For highlights, click "Watch Now" to stream
4. For standings, view team positions and statistics

## Features

### Search & Discovery
- Real-time search across multiple movie databases
- Advanced filtering by genre, year, and rating
- Latest releases updated regularly

### Streaming
- Smooth video playback
- Multiple subtitle language support
- Auto-fetched subtitle integration
- Play, pause, volume controls

### Downloads
- Multiple quality options (720p, 1080p, 4K)
- Multiple source availability
- Automatic subtitle packaging
- Direct download links

### User Experience
- Dark/Light theme toggle
- Responsive mobile design
- Smooth animations
- Intuitive UI/UX
- Fast performance

## Browser Support

- Chrome/Chromium 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Data Privacy

All user data (watchlist, history, preferences) is stored locally in your browser. No data is sent to external servers except for API calls to fetch content.

## Customization

### Changing Theme Colors
Edit the CSS variables in `styles.css`:
```css
:root {
    --primary-color: #e50914;
    --secondary-color: #221f1f;
    --text-color: #ffffff;
    --bg-color: #141414;
    --card-bg: #2f2f2f;
}
```

### Adding New Filters
Modify the filter options in `index.html` and update the `applyFilters()` function in `app.js`.

## Troubleshooting

### Movies Not Loading
- Check your internet connection
- Verify the API endpoint is accessible
- Check browser console for errors

### Subtitles Not Showing
- Ensure subtitles are available for the movie
- Try selecting a different subtitle option
- Check browser console for fetch errors

### Video Player Issues
- Clear browser cache
- Try a different video source
- Check browser video codec support

## Future Enhancements

- [ ] User authentication backend
- [ ] Cloud storage for watchlist sync
- [ ] Episode tracking for series
- [ ] Social features (ratings, reviews)
- [ ] Download management
- [ ] Advanced video player features
- [ ] Push notifications for new releases

## Legal Notice

This application is a demonstration of web development skills. Always respect copyright and terms of service of content providers. Streaming and downloading copyrighted content without permission is illegal.

## License

MIT License - See LICENSE file for details

## Contributing

Contributions are welcome! Please feel free to submit pull requests or open issues for bugs and feature requests.

## Support

For issues, questions, or suggestions, please open an issue on GitHub.

## Credits

- **APIs**: [davidcyril APIs](https://apis.davidcyril.name.ng)
- **Icons**: [Font Awesome](https://fontawesome.com)
- **Fonts**: Google Fonts / System Fonts

---

**Xinverse Pro** - Your Ultimate Anime & Sports Hub 🎬⚽
