# -*- coding: utf-8 -*-
"""
Script tao du lieu san pham mau cho Ecommerce Multivendor
Tao 20 san pham mau cho moi danh muc cap 3
"""

import mysql.connector
from mysql.connector import Error
import random
from datetime import datetime, timedelta
import sys
import io

# Set stdout encoding for Windows
if sys.platform == 'win32':
    sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding='utf-8')

# Database configuration
DB_CONFIG = {
    'host': 'localhost',
    'port': 3306,
    'database': 'ecommerce_db',
    'user': 'root',
    'password': 'TaM123456789@'
}

# Sample product images (placeholder images from picsum.photos)
def get_product_images(category_id: str, product_index: int):
    """Generate placeholder product images"""
    base_urls = [
        f"https://picsum.photos/seed/{category_id}_{product_index}_1/600/800",
        f"https://picsum.photos/seed/{category_id}_{product_index}_2/600/800",
        f"https://picsum.photos/seed/{category_id}_{product_index}_3/600/800",
    ]
    return base_urls[:random.randint(2, 3)]

# Colors for products
COLORS = ["Den", "Trang", "Xanh Navy", "Xam", "Be", "Do", "Xanh Duong", "Xanh La", "Vang", "Hong", "Nau", "Tim"]

# Sizes for different categories
SIZES = {
    "clothing": "S, M, L, XL, XXL",
    "footwear": "38, 39, 40, 41, 42, 43, 44",
    "electronics": "Mot co",
    "home": "Mot co",
    "accessories": "Mot co"
}

# Categories data (level 3 categories)
CATEGORIES = {
    # ===== NAM =====
    "men_tshirts": {"name": "Ao Thun", "products": [
        ("Ao Thun Nam Co Tron Basic", "Ao thun nam cotton 100% mem mai, thoang mat"),
        ("Ao Thun Nam In Hoa Tiet", "Ao thun nam in hoa tiet thoi trang"),
        ("Ao Thun Polo Nam Cong So", "Ao polo nam co be lich lam"),
        ("Ao Thun Nam Oversize", "Ao thun nam form rong oversize thoi trang"),
        ("Ao Thun Nam The Thao", "Ao thun nam chat lieu the thao"),
    ], "type": "clothing"},
    
    "men_casual_shirts": {"name": "Ao So Mi Thuong", "products": [
        ("Ao So Mi Nam Ke Soc", "Ao so mi nam ke soc thanh lich"),
        ("Ao So Mi Nam Oxford", "Ao so mi nam chat lieu Oxford cao cap"),
        ("Ao So Mi Nam Denim", "Ao so mi nam denim phong cach"),
        ("Ao So Mi Nam Hoa Tiet", "Ao so mi nam in hoa tiet hien dai"),
        ("Ao So Mi Nam Tron", "Ao so mi nam tron basic"),
    ], "type": "clothing"},
    
    "men_formal_shirts": {"name": "Ao So Mi Lich Su", "products": [
        ("Ao So Mi Trang Cong So", "Ao so mi trang nam cong so cao cap"),
        ("Ao So Mi Nam Slim Fit", "Ao so mi nam form slim fit thanh lich"),
        ("Ao So Mi Nam Khong Nhan", "Ao so mi nam chat lieu khong nhan"),
        ("Ao So Mi Nam Xanh Duong", "Ao so mi nam xanh duong cong so"),
        ("Ao So Mi Nam Caro", "Ao so mi nam caro nho"),
    ], "type": "clothing"},
    
    "men_jackets": {"name": "Ao Khoac", "products": [
        ("Ao Khoac Bomber Nam", "Ao khoac bomber nam phong cach"),
        ("Ao Khoac Jean Nam", "Ao khoac jean nam co dien"),
        ("Ao Khoac Gio Nam", "Ao khoac gio nam nhe, chong nuoc"),
        ("Ao Khoac Hoodie Nam", "Ao khoac hoodie nam co mu"),
        ("Ao Khoac Da Nam", "Ao khoac da nam cao cap"),
    ], "type": "clothing"},
    
    "men_jeans": {"name": "Quan Jeans", "products": [
        ("Quan Jeans Nam Slim Fit", "Quan jeans nam form slim fit"),
        ("Quan Jeans Nam Rach Goi", "Quan jeans nam rach goi phong cach"),
        ("Quan Jeans Nam Xanh Dam", "Quan jeans nam xanh dam co dien"),
        ("Quan Jeans Nam Straight", "Quan jeans nam form straight"),
        ("Quan Jeans Nam Skinny", "Quan jeans nam skinny om sat"),
    ], "type": "clothing"},
    
    "men_shorts": {"name": "Quan Short", "products": [
        ("Quan Short Nam Kaki", "Quan short nam kaki thoang mat"),
        ("Quan Short Jean Nam", "Quan short jean nam nang dong"),
        ("Quan Short The Thao Nam", "Quan short the thao nam"),
        ("Quan Short Linen Nam", "Quan short linen nam mat me"),
        ("Quan Short Dui Nam", "Quan short dui nam thoai mai"),
    ], "type": "clothing"},
    
    "men_boxers": {"name": "Quan Boxer", "products": [
        ("Quan Boxer Cotton Nam", "Quan boxer cotton 100% mem mai"),
        ("Quan Boxer Nam Hoa Tiet", "Quan boxer nam in hoa tiet"),
        ("Set 3 Quan Boxer Nam", "Set 3 quan boxer nam tiet kiem"),
        ("Quan Boxer Nam Co Gian", "Quan boxer nam co gian 4 chieu"),
        ("Quan Boxer Nam Cao Cap", "Quan boxer nam cao cap Modal"),
    ], "type": "clothing"},
    
    "men_casual_shoes": {"name": "Giay Thuong", "products": [
        ("Giay Luoi Nam Da Bo", "Giay luoi nam da bo that"),
        ("Giay Slip-on Nam", "Giay slip-on nam tien loi"),
        ("Giay Canvas Nam", "Giay canvas nam tre trung"),
        ("Giay Moi Nam", "Giay moi nam co dien"),
        ("Giay Boat Nam", "Giay boat nam phong cach"),
    ], "type": "footwear"},
    
    "men_sneakers": {"name": "Giay Sneakers", "products": [
        ("Sneaker Nam Trang Basic", "Sneaker nam trang basic"),
        ("Sneaker Nam Chunky", "Sneaker nam chunky de cao"),
        ("Sneaker Nam Running", "Sneaker nam chay bo"),
        ("Sneaker Nam High Top", "Sneaker nam co cao"),
        ("Sneaker Nam Mesh", "Sneaker nam luoi thoang khi"),
    ], "type": "footwear"},
    
    # ===== NU =====
    "women_kurtas_suits": {"name": "Bo Kurtas Suit", "products": [
        ("Bo Suit Nu Cong So", "Bo suit nu cong so thanh lich"),
        ("Dam Kurta Nu Theu Tay", "Dam kurta nu theu tay tinh xao"),
        ("Ao Kurta Nu Cotton", "Ao kurta nu cotton thoang mat"),
        ("Bo Vest Nu Oversized", "Bo vest nu oversized hien dai"),
        ("Bo Suit Nu Ke Soc", "Bo suit nu ke soc thoi trang"),
    ], "type": "clothing"},
    
    "women_kurtis_tunics": {"name": "Ao Kurtis Tunics", "products": [
        ("Ao Tunic Nu Hoa Tiet Hoa", "Ao tunic nu hoa tiet hoa sac mau"),
        ("Ao Kurti Nu Dai", "Ao kurti nu dang dai thanh lich"),
        ("Ao Tunic Nu Linen", "Ao tunic nu linen mat me"),
        ("Ao Kurti Nu Theu", "Ao kurti nu theu hoa tiet"),
        ("Ao Tunic Nu Oversize", "Ao tunic nu oversize thoai mai"),
    ], "type": "clothing"},
    
    "women_dresses": {"name": "Vay Dam", "products": [
        ("Dam Maxi Hoa Nu", "Dam maxi hoa nu thuot tha"),
        ("Vay Lien Than Cong So", "Vay lien than cong so thanh lich"),
        ("Dam Du Tiec Nu", "Dam du tiec nu sang trong"),
        ("Vay Suong Nu", "Vay suong nu don gian"),
        ("Dam Bodycon Nu", "Dam bodycon nu om sat"),
    ], "type": "clothing"},
    
    "women_tops": {"name": "Ao Kieu Ao Thun", "products": [
        ("Ao Kieu Nu Tay Phong", "Ao kieu nu tay phong nu tinh"),
        ("Ao Croptop Nu", "Ao croptop nu nang dong"),
        ("Ao So Mi Nu Trang", "Ao so mi nu trang cong so"),
        ("Ao Thun Nu Basic", "Ao thun nu basic de phoi do"),
        ("Ao Peplum Nu", "Ao peplum nu che khuyet diem"),
    ], "type": "clothing"},
    
    "women_jeans": {"name": "Quan Jeans Nu", "products": [
        ("Quan Jeans Skinny Nu", "Quan jeans skinny nu om dang"),
        ("Quan Jeans Ong Rong Nu", "Quan jeans ong rong nu retro"),
        ("Quan Jeans Mom Nu", "Quan jeans mom nu cap cao"),
        ("Quan Jeans Rach Nu", "Quan jeans rach nu ca tinh"),
        ("Quan Jeans Trang Nu", "Quan jeans trang nu sanh dieu"),
    ], "type": "clothing"},
    
    "women_heels": {"name": "Giay Cao Got", "products": [
        ("Giay Cao Got Mui Nhon", "Giay cao got mui nhon thanh lich"),
        ("Giay Cao Got Quai Trong", "Giay cao got quai trong thoi trang"),
        ("Giay Cao Got De Vuong", "Giay cao got de vuong thoai mai"),
        ("Sandal Cao Got Nu", "Sandal cao got nu sang trong"),
        ("Giay Cao Got No", "Giay cao got no dieu da"),
    ], "type": "footwear"},
    
    "women_flats": {"name": "Giay Bet Nu", "products": [
        ("Giay Bup Be Nu", "Giay bup be nu de thuong"),
        ("Giay Luoi Nu", "Giay luoi nu tien loi"),
        ("Giay Ballet Nu", "Giay ballet nu thanh lich"),
        ("Giay Oxford Nu", "Giay oxford nu phong cach"),
        ("Giay Slip-on Nu", "Giay slip-on nu nang dong"),
    ], "type": "footwear"},
    
    # ===== DIEN TU =====
    "electronics_mobiles": {"name": "Dien Thoai", "products": [
        ("Dien Thoai Samsung Galaxy A54", "Samsung Galaxy A54 man hinh AMOLED"),
        ("iPhone 15 Pro Max 256GB", "iPhone 15 Pro Max chip A17 Pro"),
        ("Xiaomi Redmi Note 13 Pro", "Xiaomi Redmi Note 13 Pro man 120Hz"),
        ("OPPO Reno 11 5G", "OPPO Reno 11 5G thiet ke mong nhe"),
        ("Vivo V29 5G", "Vivo V29 5G man cong AMOLED"),
    ], "type": "electronics"},
    
    "electronics_laptops": {"name": "Laptop", "products": [
        ("Laptop Dell Inspiron 15", "Dell Inspiron 15 Core i5 RAM 8GB"),
        ("MacBook Air M2", "MacBook Air M2 chip Apple Silicon"),
        ("Laptop ASUS Vivobook", "ASUS Vivobook Core i7 man OLED"),
        ("Laptop HP Pavilion Gaming", "HP Pavilion Gaming GTX 1650"),
        ("Laptop Lenovo IdeaPad", "Lenovo IdeaPad Ryzen 5 pin 10h"),
    ], "type": "electronics"},
    
    "electronics_audio": {"name": "Tai Nghe", "products": [
        ("Tai Nghe AirPods Pro 2", "AirPods Pro 2 chong on chu dong"),
        ("Tai Nghe Sony WH-1000XM5", "Sony WH-1000XM5 bluetooth"),
        ("Tai Nghe Samsung Galaxy Buds", "Samsung Galaxy Buds Pro 2"),
        ("Tai Nghe Gaming Logitech", "Logitech G Pro X am thanh 7.1"),
        ("Tai Nghe JBL Tune 520BT", "JBL Tune 520BT bass manh"),
    ], "type": "electronics"},
    
    "electronics_smart_home": {"name": "Nha Thong Minh", "products": [
        ("Loa Thong Minh Google Nest", "Google Nest Mini ho tro tieng Viet"),
        ("Camera Xiaomi 360", "Camera Xiaomi 360 do Full HD"),
        ("Bong Den Thong Minh Philips", "Philips Hue RGB 16 trieu mau"),
        ("O Cam Thong Minh TP-Link", "TP-Link dieu khien tu xa"),
        ("Robot Hut Bui Ecovacs", "Ecovacs Deebot tu dong"),
    ], "type": "electronics"},
    
    # ===== NHA NOI THAT =====
    "home_living_room": {"name": "Noi That Phong Khach", "products": [
        ("Sofa Goc L Da", "Sofa goc L da cao cap mau nau"),
        ("Ban Tra Go Soi", "Ban tra go soi tu nhien Scandinavian"),
        ("Ke TV Go Cong Nghiep", "Ke TV go cong nghiep hien dai"),
        ("Ghe Sofa Don", "Ghe sofa don boc vai em ai"),
        ("Den Cay Phong Khach", "Den cay phong khach LED"),
    ], "type": "home"},
    
    "home_kitchen": {"name": "Nha Bep", "products": [
        ("Bo Noi Inox 5 Mon", "Bo noi inox 5 mon 3 day"),
        ("Noi Chien Khong Dau", "Noi chien khong dau 6 lit"),
        ("May Xay Sinh To", "May xay sinh to da nang 1000W"),
        ("Binh Dun Sieu Toc", "Binh dun sieu toc 1.7L"),
        ("Bo Dao Nha Bep", "Bo dao nha bep 6 mon Nhat Ban"),
    ], "type": "home"},
    
    "home_decor": {"name": "Trang Tri Nha Cua", "products": [
        ("Tranh Canvas Nghe Thuat", "Tranh canvas nghe thuat hien dai"),
        ("Chau Cay Trang Tri", "Chau cay trang tri bang gom"),
        ("Dong Ho Treo Tuong", "Dong ho treo tuong kim loai"),
        ("Tham Trai San", "Tham trai san long xu mem mai"),
        ("Guong Trang Tri", "Guong trang tri khung kim loai"),
    ], "type": "home"},
}

def create_connection():
    """Create database connection"""
    try:
        connection = mysql.connector.connect(**DB_CONFIG)
        if connection.is_connected():
            print("[OK] Ket noi MySQL thanh cong!")
            return connection
    except Error as e:
        print(f"[ERROR] Loi ket noi: {e}")
        return None

def get_next_category_id(cursor):
    """Get the next available category ID"""
    cursor.execute("SELECT COALESCE(MAX(id), 0) + 1 FROM category")
    result = cursor.fetchone()
    return result[0] if result else 1

def get_or_create_category(cursor, category_id: str, name: str, parent_category_id: str = None, level: int = 3):
    """Get existing category or create new one"""
    cursor.execute("SELECT id FROM category WHERE category_id = %s", (category_id,))
    result = cursor.fetchone()
    
    if result:
        return result[0]
    
    parent_id = None
    if parent_category_id:
        cursor.execute("SELECT id FROM category WHERE category_id = %s", (parent_category_id,))
        parent_result = cursor.fetchone()
        if parent_result:
            parent_id = parent_result[0]
    
    next_id = get_next_category_id(cursor)
    cursor.execute(
        "INSERT INTO category (id, category_id, name, level, parent_category_id) VALUES (%s, %s, %s, %s, %s)",
        (next_id, category_id, name, level, parent_id)
    )
    return next_id

def get_seller_id(cursor):
    """Get first seller ID from database"""
    cursor.execute("SELECT id FROM seller LIMIT 1")
    result = cursor.fetchone()
    if result:
        return result[0]
    print("[WARNING] Khong tim thay seller. Vui long tao seller truoc.")
    return None

def insert_product(cursor, product_data: dict, product_id: int):
    """Insert a product into database"""
    query = """
    INSERT INTO product (
        id, title, description, mrp_price, selling_price, discount_percent,
        quantity, color, category_id, seller_id, created_at, sizes, in_stock
    ) VALUES (
        %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s
    )
    """
    cursor.execute(query, (
        product_id,
        product_data['title'],
        product_data['description'],
        product_data['mrp_price'],
        product_data['selling_price'],
        product_data['discount_percent'],
        product_data['quantity'],
        product_data['color'],
        product_data['category_id'],
        product_data['seller_id'],
        product_data['created_at'],
        product_data['sizes'],
        1  # in_stock as bit(1), 1 = True
    ))
    return product_id

def insert_product_images(cursor, product_id: int, images: list):
    """Insert product images"""
    for image in images:
        cursor.execute(
            "INSERT INTO product_images (product_id, images) VALUES (%s, %s)",
            (product_id, image)
        )

def get_next_product_id(cursor):
    """Get the next available product ID"""
    cursor.execute("SELECT COALESCE(MAX(id), 0) + 1 FROM product")
    result = cursor.fetchone()
    return result[0] if result else 1

def generate_products_for_category(cursor, category_id: str, category_data: dict, seller_id: int, next_id: int, count: int = 20):
    """Generate products for a category"""
    products_created = 0
    base_products = category_data['products']
    product_type = category_data['type']
    current_id = next_id
    
    db_category_id = get_or_create_category(cursor, category_id, category_data['name'])
    
    for i in range(count):
        base_product = base_products[i % len(base_products)]
        
        mrp_price = random.randint(150, 3000) * 1000
        discount = random.randint(10, 50)
        selling_price = int(mrp_price * (100 - discount) / 100)
        
        days_ago = random.randint(0, 90)
        created_at = datetime.now() - timedelta(days=days_ago)
        
        product_data = {
            'title': f"{base_product[0]} #{i + 1}",
            'description': base_product[1],
            'mrp_price': mrp_price,
            'selling_price': selling_price,
            'discount_percent': discount,
            'quantity': random.randint(10, 200),
            'color': random.choice(COLORS),
            'category_id': db_category_id,
            'seller_id': seller_id,
            'created_at': created_at,
            'sizes': SIZES.get(product_type, "S, M, L, XL"),
            'in_stock': True
        }
        
        insert_product(cursor, product_data, current_id)
        images = get_product_images(category_id, i)
        insert_product_images(cursor, current_id, images)
        
        current_id += 1
        products_created += 1
    
    return products_created, current_id

def main():
    """Main function to seed products"""
    print("=" * 60)
    print("BAT DAU TAO DU LIEU SAN PHAM MAU")
    print("=" * 60)
    
    connection = create_connection()
    if not connection:
        return
    
    cursor = connection.cursor()
    
    seller_id = get_seller_id(cursor)
    if not seller_id:
        connection.close()
        return
    
    print(f"Seller ID: {seller_id}")
    print("-" * 60)
    
    total_products = 0
    products_per_category = 20
    next_product_id = get_next_product_id(cursor)
    print(f"Starting product ID: {next_product_id}")
    
    try:
        for category_id, category_data in CATEGORIES.items():
            print(f"Dang tao san pham cho: {category_data['name']} ({category_id})")
            
            count, next_product_id = generate_products_for_category(
                cursor, category_id, category_data, seller_id, next_product_id, products_per_category
            )
            total_products += count
            print(f"   -> Da tao {count} san pham")
        
        connection.commit()
        
        print("-" * 60)
        print(f"HOAN THANH! Tong so san pham da tao: {total_products}")
        print(f"So danh muc: {len(CATEGORIES)}")
        print("=" * 60)
        
    except Error as e:
        print(f"[ERROR] Loi: {e}")
        import traceback
        traceback.print_exc()
        connection.rollback()
    
    finally:
        cursor.close()
        connection.close()
        print("Da dong ket noi database")

if __name__ == "__main__":
    main()
