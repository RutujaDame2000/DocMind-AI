from app.utils.hash import hash_password, verify_password

print("=" * 50)
print("Password Hash Test")
print("=" * 50)

password = "Password@123"

hashed = hash_password(password)

print(f"Original Password : {password}")
print(f"Hashed Password   : {hashed}")
print(f"Password Verified : {verify_password(password, hashed)}")

print("=" * 50)