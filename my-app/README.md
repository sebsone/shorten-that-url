# 🔗 Shorten That URL

A URL shortener built with React and TypeScript.

## Features

- 🔗 **Copy to Clipboard**: One-click copying of shortened URLs
- ✅ **URL Validation**: Automatic validation and protocol detection
- 🎯 **Direct Redirects**: Shortened URLs redirect directly to original URLs

### Development

Start the development server:
```bash
npm run dev
```
The application will be available at `http://localhost:5173`

## How It Works

1. **Enter a URL**: Type or paste any valid URL into the input field
2. **Automatic Validation**: The app validates the URL and adds `https://` if needed
3. **Generate Short URL**: A unique 6-character ID is generated for your URL
4. **Copy & Share**: Use the copy button to share your shortened URL
5. **Direct Access**: Anyone can access the original URL by visiting the shortened link

## Technical Details

- **Frontend**: React 19 with TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Storage**: Browser localStorage (for now)
- **URL Generation**: Custom algorithm using alphanumeric characters