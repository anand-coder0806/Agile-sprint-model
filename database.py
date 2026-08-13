from sqlalchemy import create_engine

from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker

DATABASE_URL="sqlite:///todos.db"
engine=create_engine(DATABASE_URL,connect_args={"check_same_thread":False})
SessionaLocal=sessionmaker(autoflush=False, autocommit=False,bind=engine)

Base=declarative_base()

def get_db():
    db=SessionaLocal()
    try:
        yield db
    finally:
        db.close()