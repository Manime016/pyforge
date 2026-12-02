import os
from contextlib import asynccontextmanager
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from sqlalchemy import create_engine, text
from dotenv import load_dotenv
load_dotenv()
engine=create_engine(os.getenv('DATABASE_URL','sqlite:///./pyforge.db'),pool_pre_ping=True)
@asynccontextmanager
async def lifespan(app):
    with engine.begin() as c:
        c.execute(text('CREATE TABLE IF NOT EXISTS progress (lesson VARCHAR(80) PRIMARY KEY, quiz INTEGER NOT NULL DEFAULT 0, passed INTEGER NOT NULL DEFAULT 0, attempts INTEGER NOT NULL DEFAULT 0, draft TEXT)'))
    yield

app=FastAPI(title='PyForge API',lifespan=lifespan)
origins=os.getenv('CORS_ORIGINS','http://localhost:5173,http://127.0.0.1:5173,https://pyforge-nu.vercel.app,https://pyforge-r93luk43k-manime016s-projects.vercel.app')
app.add_middleware(CORSMiddleware,allow_origins=[x.strip() for x in origins.split(',') if x.strip()],allow_methods=['*'],allow_headers=['*'])
class Progress(BaseModel):
    quiz: bool=False
    passed: bool=False
    attempt: bool=False
    draft: str=Field(default='',max_length=30000)
@app.get('/progress')
def progress():
    with engine.connect() as c:
        return {r['lesson']:dict(r) for r in c.execute(text('SELECT * FROM progress')).mappings()}
@app.put('/progress/{lesson}')
def save(lesson:str,p:Progress):
    with engine.begin() as c:
        old=c.execute(text('SELECT * FROM progress WHERE lesson=:id'),{'id':lesson}).mappings().first()
        values=dict(id=lesson,q=int(p.quiz or bool(old and old['quiz'])),s=int(p.passed or bool(old and old['passed'])),a=int(old['attempts'] if old else 0)+int(p.attempt),d=p.draft)
        if old: c.execute(text('UPDATE progress SET quiz=:q,passed=:s,attempts=:a,draft=:d WHERE lesson=:id'),values)
        else: c.execute(text('INSERT INTO progress (lesson,quiz,passed,attempts,draft) VALUES (:id,:q,:s,:a,:d)'),values)
    return {'ok':True}
