# VoyAgent

Start with a destination, such as "Goa for three days". VoyAgent builds a day-by-day itinerary and shows the assumptions it used for missing details. Add your starting city for flight options, or specify dates, party size, travel style and budget to refine the plan.

See the [deployment guide](docs/deployment.md) to host all three services on Vercel.

## Run locally with Docker

Start Docker Desktop and open a terminal in the repository root. If you don't have a `.env` file yet, copy `.env.example` to `.env`. In Windows Command Prompt, run

```cmd
if not exist .env copy .env.example .env
```

Set `GROQ_API_KEY` in `.env` using a key from the [Groq console](https://console.groq.com/), or configure both Cloudflare credentials. Replace `JWT_SECRET` and `INTERNAL_API_KEY` with different random strings of at least 32 characters. Keep `.env` private.

Run `docker compose up --build -d` and open [VoyAgent](http://localhost:3000). Check the [backend](http://localhost:5000/api/health) and [AI service](http://localhost:8000/health) if the app is still starting. Use `docker compose down` to stop the services.

## How recommendations work

- **Hotels and flights.** VoyAgent tries SearchApi.io and SerpAPI when configured. It labels AI suggestions as estimates when live results are unavailable.
- **Maps.** Wikipedia and OpenStreetMap Nominatim help locate destinations, stays and activities. Map tiles come from OpenStreetMap. Setting `GEOCODER_ENABLED=false` also disables the timetable and road router.
- **Travel.** For trips in India, the planner can find direct trains or routes with one change and show the drive from the nearest suitable station. With Tavily or SerpAPI configured, it can estimate train and bus fares. The Travel tab links to IRCTC to confirm train fares and seat availability.

Train schedules are bundled in `ai-service/data/timetable.json.gz`. To refresh them, run `uv run python scripts/build_timetable.py <gtfs.zip>` from `ai-service/` with the path to a GTFS archive.

The train timetable comes from [indianrailways-gtfs](https://github.com/Neo2308/indianrailways-gtfs). Road routes use [OSRM](https://project-osrm.org/) and OpenStreetMap. Airport codes come from [OurAirports](https://ourairports.com/data/) (public domain). This is a non-commercial project, and the timetable is removed on request.

Usage evidence: set `ADMIN_EMAILS` and the two `ADMIN_SEED_*` values in `.env`, run `docker compose exec backend npm run seed:admin`, then sign in as the admin and open `/admin`. See [USAGE_EVIDENCE.md](USAGE_EVIDENCE.md).

## How it fits together

| Part | Stack |
|---|---|
| `frontend/` | Next.js 16, React 19, Tailwind |
| `backend/` | Express 5, MongoDB (Mongoose), JWT cookie sessions, Zod |
| `ai-service/` domain rules and Planning Engine | FastAPI, LangGraph, Pydantic, uv |
| `ai-service/` LLM and search adapters | Groq, Cloudflare Workers AI, SearchApi.io |

The browser talks only to the backend. The backend calls the ai-service with a shared internal key. Design, rules and the boundary are in [DESIGN.md](DESIGN.md), tests in [TESTING.md](TESTING.md), and words in [UBIQUITOUS_LANGUAGE.md](UBIQUITOUS_LANGUAGE.md).

## Develop without Docker

Use Node.js 22 or later, Python 3.12, uv and MongoDB. Start MongoDB on `localhost:27017` or set `MONGO_DB_URI` in `backend/.env`. If the Docker stack is running, stop it first to free the ports.

1. Copy each service's `.env.example` to `.env` in the same directory if that file is missing. The root `.env` is for Docker Compose.
2. Set the same `INTERNAL_API_KEY` in `backend/.env` and `ai-service/.env`. Set `JWT_SECRET` in the backend and the AI provider credentials in the AI service.
3. Install dependencies from the repository root.

```sh
uv sync --directory ai-service --frozen
npm --prefix backend ci
npm --prefix frontend ci
```

Start each service in a separate terminal from the repository root.

| Service | Command |
|---|---|
| AI service | `uv run --directory ai-service uvicorn app:create_app --factory --reload --port 8000` |
| Backend | `npm --prefix backend run dev` |
| Frontend | `npm --prefix frontend run dev` |

Open [VoyAgent](http://localhost:3000). See [Running the tests](TESTING.md#running-the-tests) for the checks you can run locally.
