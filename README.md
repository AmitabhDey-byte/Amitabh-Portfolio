# Amitabh Portfolio

The frontend is Next.js and the contact service is FastAPI with Postgres.

## Run locally

```powershell
npm install
npm run dev
```

Run the API in a second terminal:

```powershell
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
$env:DATABASE_URL="postgresql://postgres:postgres@localhost:5432/amitabh_portfolio"
uvicorn main:app --reload
```

Open `http://localhost:3000`.

The contact form stores submissions in the `contacts` table. Replace the placeholder project, certificate, and social links in `app/page.tsx` with your real details. Add a licensed `dandelions.mp3` file at `public/media/dandelions.mp3` for the music player.
