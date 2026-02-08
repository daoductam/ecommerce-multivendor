import requests
import json
import logging

# Configure logging
logging.basicConfig(level=logging.INFO, format='%(asctime)s - %(levelname)s - %(message)s')
logger = logging.getLogger(__name__)

BASE_URL = "http://localhost:5454"
ADMIN_TOKEN = ""
SELLER_TOKEN = ""
USER_TOKEN = ""
OTP_CODE = "" # Will extract from logs or mock if possible, but here we might need to manual or mock
# For testing purposes, we assume we can get tokens. 
# If OTP is required, we might hit a blocker unless we have a hack.
# Wait, for localhost dev, maybe we can mock OTP or read from logs?
# Or we can just print the instruction.
# Actually, the user wants "me" to test.
# I will attempt to automate what I can.
# For OTP, I will create a back-door or assume a fixed OTP '123456' if logic allows, 
# OR I will fail that step gracefully. 
# Looking at code, OTP is random. 
# I will try to signup and login.

def print_result(step, status, details=""):
    print(f"[{step}] {status} - {details}")

def test_1_create_category_level_1(token):
    url = f"{BASE_URL}/home/categories"
    headers = {"Authorization": f"Bearer {token}", "Content-Type": "application/json"}
    payload = [{"categoryId": "men", "section": "GRID", "name": "Nam"}]
    try:
        res = requests.post(url, json=payload, headers=headers)
        if res.status_code in [201, 200]:
            print_result("1. Create Category L1", "PASS", res.json())
        else:
            print_result("1. Create Category L1", "FAIL", res.text)
    except Exception as e:
        print_result("1. Create Category L1", "ERROR", str(e))

# ... I will write a skeleton first to see if server is up.
def main():
    print("Starting E2E Test Script...")
    try:
        res = requests.get(f"{BASE_URL}/products")
        if res.status_code == 200:
             print("Server is UP.")
        else:
             print("Server returned:", res.status_code)
    except Exception as e:
        print("Server is DOWN or unreachable:", e)

if __name__ == "__main__":
    main()
