
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from pydantic import BaseModel, Field

from database import get_db
from models import User, Ward
from auth import hash_password
from admin_auth import require_super_admin


router = APIRouter(
    prefix="/admin",
    tags=["Admin Management"]
)


class CreateWardAdmin(BaseModel):
    username: str = Field(min_length=3, max_length=50)
    password: str = Field(min_length=8)
    ward_id: int


@router.post("/create-ward-admin")
def create_ward_admin(
    data: CreateWardAdmin,
    db: Session = Depends(get_db),
    current_user: User = Depends(require_super_admin)
):
    # Check duplicate username
    existing_user = db.query(User).filter(
        User.username == data.username
    ).first()

    if existing_user:
        raise HTTPException(
            status_code=400,
            detail="Username already exists"
        )

    # Check whether ward exists
    ward = db.query(Ward).filter(
        Ward.id == data.ward_id
    ).first()

    if not ward:
        raise HTTPException(
            status_code=404,
            detail="Ward not found"
        )

    # Create new Ward Sub Admin
    new_admin = User(
        username=data.username,
        hashed_password=hash_password(data.password),
        role="sub_admin",
        ward_id=data.ward_id,
        is_active=True
    )

    db.add(new_admin)
    db.commit()
    db.refresh(new_admin)

    return {
        "message": "Ward Sub Admin created successfully",
        "admin_id": new_admin.id,
        "username": new_admin.username,
        "role": new_admin.role,
        "ward_id": new_admin.ward_id
    }
@router.get("/wards")
def get_all_wards(
    db: Session = Depends(get_db),
    current_user: User = Depends(require_super_admin)
):
    wards = db.query(Ward).all()

    return {
        "total_wards": len(wards),
        "wards": [
            {
                "id": ward.id,
                "ward_number": ward.ward_number,
                "ward_name": ward.ward_name,
                "municipality": ward.municipality
            }
            for ward in wards
        ]
    }
class CreateWard(BaseModel):
    ward_number: int = Field(gt=0)
    ward_name: str = Field(min_length=2, max_length=100)
    municipality: str = Field(min_length=2, max_length=100)


@router.post("/create-ward")
def create_ward(
    data: CreateWard,
    db: Session = Depends(get_db),
    current_user: User = Depends(require_super_admin)
):
    existing_ward = db.query(Ward).filter(
        Ward.ward_number == data.ward_number
    ).first()

    if existing_ward:
        raise HTTPException(
            status_code=400,
            detail="Ward number already exists"
        )

    new_ward = Ward(
        ward_number=data.ward_number,
        ward_name=data.ward_name,
        municipality=data.municipality
    )

    db.add(new_ward)
    db.commit()
    db.refresh(new_ward)

    return {
        "message": "Ward created successfully",
        "id": new_ward.id,
        "ward_number": new_ward.ward_number,
        "ward_name": new_ward.ward_name,
        "municipality": new_ward.municipality
    }