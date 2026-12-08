
from getpass import getpass

from database import SessionLocal
from models import User
from auth import hash_password

db = SessionLocal()

try:
    username = input("Enter Super Admin username: ").strip()

    existing_user = db.query(User).filter(
        User.username == username
    ).first()

    if existing_user:
        print("This username already exists!")
    else:
        password = getpass("Enter Super Admin password: ")
        confirm_password = getpass("Confirm password: ")

        if not username:
            print("Username cannot be empty!")

        elif len(password) < 8:
            print("Password must be at least 8 characters!")

        elif password != confirm_password:
            print("Passwords do not match!")

        else:
            admin = User(
                username=username,
                hashed_password=hash_password(password),
                role="super_admin",
                ward_id=None
            )

            db.add(admin)
            db.commit()

            print("Super Admin created successfully!")

finally:
    db.close()
