from app.utils.jwt import create_access_token, verify_access_token

print("=" * 50)
print("JWT Test")
print("=" * 50)

token = create_access_token(
    {"sub": "sourabh@test.com"}
)

print("Generated Token:")
print(token)

print()

payload = verify_access_token(token)

print("Decoded Payload:")
print(payload)

print("=" * 50)