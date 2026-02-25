# HiAnime API

A powerful and efficient API for accessing anime information, streaming links, and related data from HiAnime. Built with Bun and Hono for blazing-fast performance.

## Features

- 🚀 Fast and lightweight API built with Bun runtime
- 📺 Anime information, episodes, and streaming links
- 🔍 Search and filter functionality
- 📅 Anime schedules and upcoming episodes
- 🎭 Character information and details
- 📰 Latest anime news
- 🎲 Random anime suggestions
- 💾 Redis caching for improved performance
- 🔒 Rate limiting and CORS support
- 🐳 Docker support for easy deployment

## Tech Stack

- **Runtime**: Bun
- **Framework**: Hono
- **Caching**: Upstash Redis
- **Scraping**: Cheerio, Axios
- **Deployment**: Cloudflare Workers (optional), Docker

## Prerequisites

- [Bun](https://bun.sh) v1.3.1 or higher
- Redis instance (Upstash recommended) - optional but recommended for caching
- Node.js (for npm compatibility) - optional

## Installation

### Local Setup

1. Clone the repository:
```bash
git clone https://github.com/dksmadboy/hianime-api.git
cd hianime-api
```

2. Install dependencies:
```bash
bun install
```

3. Create a `.env` file in the root directory:
```env
# Server Configuration
PORT=3000
NODE_ENV=development
BASE_URL=http://localhost:3000

# HiAnime URLs
HIANIME_BASE_URL=https://hianime.vc
HIANIME_BASE_URL_V2=https://aniwatchtv.to

# Redis Configuration (Optional but recommended)
UPSTASH_REDIS_REST_URL=your_redis_url
UPSTASH_REDIS_REST_TOKEN=your_redis_token

# CORS Configuration
ORIGIN=*

# Rate Limiting
RATE_LIMIT_ENABLED=true
RATE_LIMIT_WINDOW_MS=60000
RATE_LIMIT_LIMIT=100

# Logging
ENABLE_LOGGING=true
LOG_LEVEL=INFO

# Provider URLs
MEGACLOUD_URL=https://megacloud.blog
MEGAPLAY_URL=https://megaplay.buzz
VIDWISH_URL=https://vidwish.live

# User Agent
USER_AGENT=Mozilla/5.0 (X11; Linux x86_64; rv:122.0) Gecko/20100101 Firefox/122.0
```

4. Start the development server:
```bash
bun run dev:local
```

The API will be available at `http://localhost:3000`

### Docker Setup

1. Build the Docker image:
```bash
docker build -t hianime-api .
```

2. Run the container:
```bash
docker run -p 3000:3000 --env-file .env hianime-api
```

### Cloudflare Workers Deployment

1. Install Wrangler CLI:
```bash
bun add -g wrangler
```

2. Login to Cloudflare:
```bash
bun run cf:login
```

3. Deploy to Cloudflare Workers:
```bash
bun run deploy
```

## Available Scripts

- `bun run dev:local` - Start development server with hot reload
- `bun run start` - Start production server
- `bun run dev` - Start Cloudflare Workers development server
- `bun run deploy` - Deploy to Cloudflare Workers
- `bun run lint` - Run ESLint
- `bun run lint:fix` - Fix linting issues and format code
- `bun run test` - Run tests

## API Endpoints

Base URL: `http://localhost:3000/api/v1`

### General

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/` | GET | API documentation |

### Anime Information

| Endpoint | Method | Description | Query Parameters |
|----------|--------|-------------|------------------|
| `/home` | GET | Get homepage anime data | - |
| `/anime/:id` | GET | Get detailed anime information | - |
| `/animes/:query/:category?` | GET | Get anime list by query | `query`: search term, `category`: optional category |
| `/search` | GET | Search for anime | `q`: search query, `page`: page number |
| `/random` | GET | Get random anime | - |

### Episodes & Streaming

| Endpoint | Method | Description | Query Parameters |
|----------|--------|-------------|------------------|
| `/episodes/:id` | GET | Get anime episodes | - |
| `/servers` | GET | Get available streaming servers | `episodeId`: episode ID |
| `/stream` | GET | Get streaming links | `episodeId`: episode ID, `server`: server name, `category`: sub/dub |
| `/embed/:server/:id/:type` | GET | Get embed player | - |
| `/embed` | GET | Get embed player | `server`, `id`, `type` |

### Schedules

| Endpoint | Method | Description | Query Parameters |
|----------|--------|-------------|------------------|
| `/schedules` | GET | Get anime schedules | `date`: YYYY-MM-DD format |
| `/schedule/next/:id` | GET | Get next episode schedule | - |

### Characters

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/characters/:id` | GET | Get anime characters |
| `/character/:id` | GET | Get character details |

### Filters & Genres

| Endpoint | Method | Description | Query Parameters |
|----------|--------|-------------|------------------|
| `/filter` | GET | Filter anime | `type`, `rating`, `score`, `season`, `language`, `status`, `genres`, `start_date`, `end_date`, `sort`, `page` |
| `/filter/options` | GET | Get available filter options | - |
| `/genres` | GET | Get all genres | - |

### Additional Features

| Endpoint | Method | Description | Query Parameters |
|----------|--------|-------------|------------------|
| `/suggestion` | GET | Get anime suggestions | `q`: search query |
| `/news` | GET | Get latest anime news | `page`: page number |
| `/watch2gether` | GET | Get watch2gether data | `episodeId`: episode ID |
| `/proxy` | GET | Proxy for media files | `url`: media URL |
| `/embed/proxy` | GET | Proxy for M3U8 streams | `url`: M3U8 URL |

### Admin

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/admin/clear-cache` | GET | Clear all cache | Requires authentication |

## Usage Examples

### Get Homepage Data
```bash
curl http://localhost:3000/api/v1/home
```

### Search for Anime
```bash
curl "http://localhost:3000/api/v1/search?q=naruto&page=1"
```

### Get Anime Details
```bash
curl http://localhost:3000/api/v1/anime/naruto-shippuden-355
```

### Get Episodes
```bash
curl http://localhost:3000/api/v1/episodes/naruto-shippuden-355
```

### Get Streaming Servers
```bash
curl "http://localhost:3000/api/v1/servers?episodeId=naruto-shippuden-355$episode$12345"
```

### Get Stream Links
```bash
curl "http://localhost:3000/api/v1/stream?episodeId=naruto-shippuden-355$episode$12345&server=hd-1&category=sub"
```

### Filter Anime
```bash
curl "http://localhost:3000/api/v1/filter?type=movie&rating=r&sort=most-popular&page=1"
```

### Get Schedules
```bash
curl "http://localhost:3000/api/v1/schedules?date=2024-03-20"
```

## Response Format

All API responses follow this structure:

### Success Response
```json
{
  "success": true,
  "data": {
    // Response data
  }
}
```

### Error Response
```json
{
  "success": false,
  "message": "Error message",
  "statusCode": 400
}
```

## Rate Limiting

The API implements rate limiting to prevent abuse:
- Default: 100 requests per minute per IP
- Can be configured via environment variables
- Excluded routes: `/proxy`, `/embed`

## Caching

The API uses Redis for caching to improve performance:
- Cache automatically clears every 30 minutes
- Manual cache clearing available via `/admin/clear-cache`
- Configurable via environment variables

## CORS

CORS is enabled by default. Configure allowed origins via the `ORIGIN` environment variable:
- Single origin: `ORIGIN=https://example.com`
- Multiple origins: `ORIGIN=https://example.com,https://another.com`
- All origins: `ORIGIN=*`

## Development

### Project Structure
```
hianime-api/
├── src/
│   ├── config/          # Configuration files
│   ├── controllers/     # Route controllers
│   ├── extractor/       # Data extraction logic
│   ├── middleware/      # Custom middleware
│   ├── parsers/         # Stream parsers and decryptors
│   ├── routes/          # API routes
│   ├── services/        # External services
│   ├── utils/           # Utility functions
│   ├── app.js           # Hono app setup
│   └── worker.js        # Cloudflare Worker entry
├── index.js             # Server entry point
├── Dockerfile           # Docker configuration
├── wrangler.toml        # Cloudflare Workers config
└── package.json         # Dependencies
```

### Adding New Endpoints

1. Create a controller in `src/controllers/`
2. Create an extractor in `src/extractor/` (if needed)
3. Add the route in `src/routes/routes.js`
4. Update this README

## Testing

Test files are included for endpoint verification:
- `test-endpoints.js` - Test individual endpoints
- `test-all-endpoints.js` - Test all endpoints
- `test-naruto-playback.js` - Test streaming functionality

Run tests:
```bash
bun run test
```

## Troubleshooting

### Port Already in Use
```bash
# Change the PORT in .env file or kill the process
lsof -ti:3000 | xargs kill -9
```

### Redis Connection Issues
- Verify your Redis URL and token in `.env`
- Check if Redis instance is accessible
- The API will work without Redis but with reduced performance

### Rate Limit Issues
- Adjust `RATE_LIMIT_LIMIT` in `.env`
- Disable rate limiting: `RATE_LIMIT_ENABLED=false`

## Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit your changes: `git commit -m 'Add amazing feature'`
4. Push to the branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Disclaimer

This API is for educational purposes only. Please respect the original content providers and use this responsibly. The developers are not responsible for any misuse of this API.

## Support

For issues, questions, or contributions, please open an issue on [GitHub](https://github.com/dksmadboy/hianime-api/issues).

## Acknowledgments

- Built with [Bun](https://bun.sh)
- Powered by [Hono](https://hono.dev)
- Caching by [Upstash Redis](https://upstash.com)

---

Made with ❤️ by the community
