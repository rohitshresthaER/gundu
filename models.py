
from sqlalchemy import Column, Integer, String, Boolean, ForeignKey
from sqlalchemy.orm import relationship

from database import Base


class Ward(Base):
    __tablename__ = "wards"

    id = Column(Integer, primary_key=True, index=True)
    ward_number = Column(Integer, unique=True, nullable=False)
    ward_name = Column(String, nullable=False)
    municipality = Column(String, nullable=False)

    admins = relationship("User", back_populates="ward")


class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    username = Column(String, unique=True, nullable=False)
    hashed_password = Column(String, nullable=False)

    role = Column(String, nullable=False)
    is_active = Column(Boolean, default=True)

    ward_id = Column(Integer, ForeignKey("wards.id"), nullable=True)

    ward = relationship("Ward", back_populates="admins")
