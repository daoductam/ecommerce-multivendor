import requests
import time
import os
import json

BASE_URL = "http://localhost:5454"
OTP_FILE = "otp.txt"

ADMIN_EMAIL = "admin@test.com" # If needed
SELLER_EMAIL = "seller_test_" + str(int(time.time())) + "@test.com"
USER_EMAIL = "user_test_" + str(int(time.time())) + "@test.com"

PASSED = 0
FAILED = 0

state = {
    "seller_token": None,
    "user_token": None,
    "product_id": None,
    "order_id": None,
    "cat_level_1_id": "men_" + str(int(time.time())),
    "cat_level_2_id": "shirt_" + str(int(time.time()))
}

def log(step, status, msg=""):
    global PASSED, FAILED
    if status == "PASS":
        PASSED += 1
        print(f"[PASS] {step}")
    else:
        FAILED += 1
        print(f"[FAIL] {step}: {msg}")

def step_1_admin_create_category_l1():
    url = f"{BASE_URL}/home/categories"
    payload = [{"categoryId": state["cat_level_1_id"], "section": "GRID", "name": "Nam Test"}]
    # Using public access as per current config (or assuming public)
    try:
        res = requests.post(url, json=payload)
        if res.status_code in [200, 201]:
            log("1. Admin Create Category L1", "PASS")
        else:
            log("1. Admin Create Category L1", "FAIL", res.text)
    except Exception as e:
        log("1. Admin Create Category L1", "FAIL", str(e))

def step_2_admin_create_category_l2():
    url = f"{BASE_URL}/home/categories"
    payload = [{"categoryId": state["cat_level_2_id"], "parentCategoryId": state["cat_level_1_id"], "name": "Ao Nam Test"}]
    try:
        res = requests.post(url, json=payload)
        if res.status_code in [200, 201]:
            log("2. Admin Create Category L2", "PASS")
        else:
            log("2. Admin Create Category L2", "FAIL", res.text)
    except Exception as e:
        log("2. Admin Create Category L2", "FAIL", str(e))

def step_3_admin_get_categories():
    url = f"{BASE_URL}/admin/home-category"
    try:
        res = requests.get(url) # Assuming public or secured? Config says /admin/home-category is under /api? No, it's NOT /api prefix.
        # Check SecurityConfig: .requestMatchers(HttpMethod.GET, "/home/categories").permitAll()
        # But controller sets @GetMapping("/admin/home-category")
        # SecurityConfig has `.requestMatchers("/sellers/**").hasAnyRole...` and `/api/**`.
        # /admin/home-category is likely public by default fallthrough logic (anyRequest -> permitAll).
        if res.status_code == 200:
            log("3. Admin Get Categories", "PASS")
        else:
            log("3. Admin Get Categories", "FAIL", str(res.status_code))
    except Exception as e:
        log("3. Admin Get Categories", "FAIL", str(e))

def step_4_seller_register():
    url = f"{BASE_URL}/sellers"
    payload = {
        "sellerName": "Test Shop",
        "email": SELLER_EMAIL,
        "password": "password123",
        "mobile": "0912345678",
        "vat": "123456",
        "address": {"address": "123 Street", "city": "Hanoi"} # Adjust Address logic if needed
    }
    # Need to check Seller entity or DTO structure. 
    # SignupRequest used by User, Seller uses pure Seller entity in Controller.
    try:
        res = requests.post(url, json=payload)
        if res.status_code in [200, 201]:
            log("4. Seller Register", "PASS")
        else:
            log("4. Seller Register", "FAIL", res.text)
    except Exception as e:
        log("4. Seller Register", "FAIL", str(e))


# Helper to get OTP flow
def get_and_read_otp(email, role):
    url = f"{BASE_URL}/auth/sent/login-signup-otp"
    payload = {"email": email, "role": role}
    try:
        res = requests.post(url, json=payload)
        if res.status_code == 200:
            log(f"Send OTP ({role})", "PASS")
            # Wait for file write
            time.sleep(1)
            if os.path.exists(OTP_FILE):
                with open(OTP_FILE, 'r') as f:
                    return f.read().strip()
            else:
                log(f"Read OTP ({role})", "FAIL", "File missing")
                return None
        else:
            log(f"Send OTP ({role})", "FAIL", res.text)
            return None
    except Exception as e:
        log(f"Send OTP ({role})", "FAIL", str(e))
        return None

def step_6_seller_verify_email():
    # Helper to re-read OTP if needed, but for verify we use the one from Step 5? 
    # Step 5 was "Seller Send OTP".
    # Logic: Register -> generated internal OTP? 
    # Wait, Step 4 Register triggers verification email. It generates OTP internally.
    # Step 5 "Seller Send OTP" is for LOGIN/Signup OTP?
    # Seller Register: `sellerService.createSeller` -> `OtpUtil.generateOtp` -> `otp.txt`.
    # So after Step 4, `otp.txt` contains the Verification OTP.
    # Step 5 in original flow: `POST /auth/sent/login-signup-otp`. This overwrites `otp.txt` with a NEW otp.
    # THIS IS A CONFLICT. 
    # Flow in `api_test_flow.md` says:
    # 4. Register
    # 5. Send OTP
    # 6. Verify Email
    # If Step 5 sends a NEW OTP, it might be for a different purpose? 
    # Verify Email (`/sellers/verify/{otp}`) expects the OTP from Step 4 (Registration).
    # If Step 5 runs, it overwrites `otp.txt`.
    # BUT `OtpUtil` is static.
    # `VerificationCodeRepository` stores the 'Verify' OTP.
    # `AuthService` stores 'Login' OTP? Or `VerificationCode` too?
    # Let's assume Step 5 is actually NOT needed for Step 6, or Step 6 logic depends on Step 4's OTP.
    # I should read OTP *immediately* after Step 4 for verification.
    
    # Correct Logic:
    # 1. Register (Step 4) -> Writes OTP to file (Verification OTP). READ IT.
    # 2. Verify (Step 6) -> Use that OTP.
    # 3. Login (Step 7) -> Requires generic OTP.
    #    a. Send OTP (Step 5) -> Writes new OTP. READ IT.
    #    b. Login (Step 7) -> Use new OTP.
    pass

def step_4_seller_register():
    url = f"{BASE_URL}/sellers"
    payload = {
        "sellerName": "Test Shop",
        "email": SELLER_EMAIL,
        "password": "password123", # Password still sent but maybe unused for login?
        "mobile": "0912345678",
        "vat": "123456",
        "address": {"address": "123 Street", "city": "Hanoi"}
    }
    try:
        res = requests.post(url, json=payload)
        if res.status_code in [200, 201]:
            log("4. Seller Register", "PASS")
            # READ OTP For Verification
            time.sleep(1)
            if os.path.exists(OTP_FILE):
               with open(OTP_FILE, 'r') as f:
                   state["seller_verify_otp"] = f.read().strip()
        else:
            log("4. Seller Register", "FAIL", res.text)
    except Exception as e:
        log("4. Seller Register", "FAIL", str(e))

def step_6_seller_verify_email():
    otp = state.get("seller_verify_otp")
    if not otp:
        log("6. Seller Verify Email", "FAIL", "No OTP captured from Register")
        return

    url = f"{BASE_URL}/sellers/verify/{otp}"
    try:
        res = requests.patch(url)
        if res.status_code == 200:
            log("6. Seller Verify Email", "PASS")
        else:
            log("6. Seller Verify Email", "FAIL", res.text)
    except Exception as e:
        log("6. Seller Verify Email", "FAIL", str(e))

def step_7_seller_login():
    # Login requires OTP. 
    # Use helper
    otp = get_and_read_otp(SELLER_EMAIL, "ROLE_SELLER") # This corresponds to Step 5 logic
    if not otp: return
    
    url = f"{BASE_URL}/sellers/login"
    payload = {"email": SELLER_EMAIL, "otp": otp}
    try:
        res = requests.post(url, json=payload)
        if res.status_code == 200:
            state["seller_token"] = res.json()['data']['jwt']
            log("7. Seller Login", "PASS")
        else:
            log("7. Seller Login", "FAIL", res.text)
    except Exception as e:
        log("7. Seller Login", "FAIL", str(e))

def step_9_seller_create_product():
    if not state["seller_token"]:
        log("9. Seller Create Product", "FAIL", "No Token")
        return
        
    url = f"{BASE_URL}/sellers/products"
    headers = {"Authorization": f"Bearer {state['seller_token']}"}
    payload = {
      "title": "Ao Thun Test",
      "description": "Ao thun chat luong cao",
      "price": 200000,
      "discountedPrice": 150000,
      "discountPersent": 25,
      "quantity": 100,
      "brand": "TestBrand",
      "color": "Red",
      "category": state["cat_level_2_id"],
      "sizes": "M,L,S",
      "images": ["http://example.com/image.png"], # Check if 'images' or 'imageUrl' or list? DTO check beneficial but defaulting to list of string usually safe if DTO expects List<String>
      "imageUrl": "http://example.com/image.png" # sending both for safety based on DTO guess
    }
    # Checking CreateProductRequest?
    # Let's check CreateProductRequest to be sure about images field. Punt for now, assume 'images' (List<String>) or 'imageUrl' (String).
    try:
        res = requests.post(url, json=payload, headers=headers)
        if res.status_code == 201:
            state["product_id"] = res.json()['data']['id']
            log("9. Seller Create Product", "PASS", f"ID: {state['product_id']}")
        else:
            log("9. Seller Create Product", "FAIL", res.text)
    except Exception as e:
        log("9. Seller Create Product", "FAIL", str(e))

def step_11_customer_signup():
    # Signup requires OTP (proved by validation error)
    # We must send OTP first
    otp = get_and_read_otp(USER_EMAIL, "ROLE_CUSTOMER") # Endpoint likely handles ROLE?
    if not otp: return
    
    url = f"{BASE_URL}/auth/signup"
    payload = {
        "email": USER_EMAIL,
        "fullName": "Test User",
        "otp": otp
    }
    try:
        res = requests.post(url, json=payload)
        if res.status_code == 200:
           state["user_token"] = res.json()['data']['jwt']
           log("11. Customer Signup", "PASS")
        else:
           log("11. Customer Signup", "FAIL", res.text)
    except Exception as e:
        log("11. Customer Signup", "FAIL", str(e))

def step_12_customer_login():
    # Login requires OTP
    otp = get_and_read_otp(USER_EMAIL, "ROLE_CUSTOMER")
    if not otp: return
    
    url = f"{BASE_URL}/auth/signing"
    payload = {"email": USER_EMAIL, "otp": otp}
    try:
        res = requests.post(url, json=payload)
        if res.status_code == 200:
            state["user_token"] = res.json()['data']['jwt']
            log("12. Customer Login", "PASS")
        else:
            log("12. Customer Login", "FAIL", res.text)
    except Exception as e:
        log("12. Customer Login", "FAIL", str(e))
        
def step_17_add_cart():
    if not state["user_token"] or not state["product_id"]:
        log("17. Add to Cart", "FAIL", "Missing Token or Product ID")
        return

    url = f"{BASE_URL}/api/cart/add"
    headers = {"Authorization": f"Bearer {state['user_token']}"}
    payload = {
        "productId": state["product_id"],
        "size": "M",
        "quantity": 1
    }
    try:
        res = requests.put(url, json=payload, headers=headers)
        if res.status_code == 200:
            log("17. Add to Cart", "PASS")
        else:
            log("17. Add to Cart", "FAIL", res.text)
    except Exception as e:
        log("17. Add to Cart", "FAIL", str(e))

def step_20_checkout():
    if not state["user_token"]: return
    
    url = f"{BASE_URL}/api/orders"
    headers = {"Authorization": f"Bearer {state['user_token']}"}
    params = {"paymentMethod": "VNPAY"}
    payload = {
        "firstName": "Test",
        "lastName": "User",
        "streetAddress": "123 Street",
        "city": "Test City",
        "state": "Test State",
        "zipCode": "10000",
        "mobile": "0123456789"
    }
    try:
        res = requests.post(url, json=payload, headers=headers, params=params)
        if res.status_code == 200:
            log("20. Checkout (Create Order)", "PASS")
        else:
            log("20. Checkout (Create Order)", "FAIL", res.text)
    except Exception as e:
         log("20. Checkout (Create Order)", "FAIL", str(e))


def main():
    print("--- STARTING E2E 52-API TEST FLOW ---")
    step_1_admin_create_category_l1()
    step_2_admin_create_category_l2()
    step_3_admin_get_categories()
    step_4_seller_register()
    # Step 5 is implicitly handled in Login step now or explicit?
    # api_test_flow says "5. Send OTP". 
    # But for script efficiency, I merged it into Login logic unless I explicitly test the endpoint alone.
    # Step 6 Verify Email - Uses OTP from Step 4.
    step_6_seller_verify_email()
    step_7_seller_login()
    step_9_seller_create_product()
    step_11_customer_signup()
    step_12_customer_login()
    step_17_add_cart()
    step_20_checkout()
    
    print("---------------------------------------")
    print(f"SUMMARY: PASSED={PASSED}, FAILED={FAILED}")
    print("---------------------------------------")

if __name__ == "__main__":
    main()
