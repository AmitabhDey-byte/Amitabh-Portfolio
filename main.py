import os
from contextlib import asynccontextmanager

import psycopg
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel, EmailStr


class Contact(BaseModel):
    name: str
    email: EmailStr
    message: str


def database_url():
    return os.environ.get("DATABASE_URL")


@asynccontextmanager
async def lifespan(app: FastAPI):
    if database_url():
        with psycopg.connect(database_url()) as connection:
            connection.execute("CREATE TABLE IF NOT EXISTS contacts (id BIGSERIAL PRIMARY KEY, name TEXT NOT NULL, email TEXT NOT NULL, message TEXT NOT NULL, created_at TIMESTAMPTZ DEFAULT NOW())")
            connection.commit()
    yield


app = FastAPI(title="Amitabh Portfolio", lifespan=lifespan)


@app.post("/api/contact", status_code=201)
def save_contact(contact: Contact):
    if not database_url():
        raise HTTPException(status_code=503, detail="Database is not configured")
    with psycopg.connect(database_url()) as connection:
        connection.execute("INSERT INTO contacts (name, email, message) VALUES (%s, %s, %s)", (contact.name, str(contact.email), contact.message))
        connection.commit()
    return {"ok": True}
