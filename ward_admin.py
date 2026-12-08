
from getpass import getpass

from database import SessionLocal
from models import User, Ward
from auth import hash_password

db = SessionLocal()

try:
    ward_number = int(input("Enter Ward Number: "))
    ward_name = input("Enter Ward Name: ").strip()
    municipality = input("Enter Municipality Name: ").strip()

    username = input("Enter Sub Admin Username: ").strip()
    password = getpass("Enter Password: ")
    confirm_password = getpass("Confirm Password: ")

    existing_ward = db.query(Ward).filter(
        Ward.ward_number == ward_number
    ).first()

    existing_user = db.query(User).filter(
        User.username == username
    ).first()

    if existing_ward:
        print("This ward already exists!")

    elif existing_user:
        print("This username already exists!")

    elif not all([ward_name, municipality, username]):
        print("All fields are required!")

    elif len(password) < 8:
        print("Password must be at least 8 characters!")

    elif password != confirm_password:
        print("Passwords do not match!")

    else:
        ward = Ward(
            ward_number=ward_number,
            ward_name=ward_name,
            municipality=municipality
        )

        db.add(ward)
        db.flush()

        sub_admin = User(
            username=username,
            hashed_password=hash_password(password),
            role="sub_admin",
            ward_id=ward.id
        )

        db.add(sub_admin)
        db.commit()

        print("Ward and Sub Admin created successfully!")

finally:
    db.close()
