export const mainCategory = [
  {
    name: "Nam",
    categoryId: "men",
    level: 1,
    levelTwoCategory: [
      {
        name: "Áo Nam", // Sửa từ "Topwere"
        categoryId: "men_topwear",
        parentCategoryId: "men",
        level: 2,
      },
      {
        name: "Quần Nam", // Sửa từ "Bottomwere"
        categoryId: "men_bottomwear",
        parentCategoryId: "men",
        level: 2,
      },
      {
        name: "Đồ Lót & Đồ Ngủ", // Sửa từ "Innerwere And Sleepwere"
        categoryId: "men_innerwear_sleepwear",
        parentCategoryId: "men",
        level: 2,
      },
      {
        name: "Giày Dép Nam", // Sửa từ "Footwere"
        categoryId: "men_footwear",
        parentCategoryId: "men",
        level: 2,
      },
      {
        name: "Phụ Kiện",
        categoryId: "men_accessories",
        parentCategoryId: "men",
        level: 2,
      },
    ],
  },
  {
    name: "Nữ",
    categoryId: "women",
    level: 1,
    levelTwoCategory: [
      {
        name: "Váy & Đầm",
        categoryId: "women_dresses",
        parentCategoryId: "women",
        level: 2,
      },
      {
        name: "Áo Kiểu & Áo Thun",
        categoryId: "women_tops",
        parentCategoryId: "women",
        level: 2,
      },
      {
        name: "Quần Jeans & Jeggings",
        categoryId: "women_jeans",
        parentCategoryId: "women",
        level: 2,
      },
      {
        name: "Túi Xách & Ví Cầm Tay",
        categoryId: "women_handbags",
        parentCategoryId: "women",
        level: 2,
      },
      {
        name: "Giày Dép Nữ",
        categoryId: "women_footwear",
        parentCategoryId: "women",
        level: 2,
      },
    ],
  },
  {
    name: "Đồ Điện Tử",
    categoryId: "electronics",
    level: 1,
    levelTwoCategory: [
      {
        name: "Điện Thoại & Máy Tính Bảng",
        categoryId: "electronics_mobiles",
        parentCategoryId: "electronics",
        level: 2,
      },
      {
        name: "Laptop & Máy Tính",
        categoryId: "electronics_laptops",
        parentCategoryId: "electronics",
        level: 2,
      },
      {
        name: "Tai Nghe & Âm Thanh",
        categoryId: "electronics_audio",
        parentCategoryId: "electronics",
        level: 2,
      },
      {
        name: "Nhà Thông Minh",
        categoryId: "electronics_smart_home",
        parentCategoryId: "electronics",
        level: 2,
      },
    ],
  },
  {
    name: "Nhà & Nội Thất",
    categoryId: "home_furniture",
    level: 1,
    levelTwoCategory: [
      {
        name: "Nội Thất Phòng Khách",
        categoryId: "home_living_room",
        parentCategoryId: "home_furniture",
        level: 2,
      },
      {
        name: "Nhà Bếp & Phòng Ăn",
        categoryId: "home_kitchen",
        parentCategoryId: "home_furniture",
        level: 2,
      },
      {
        name: "Trang Trí Nhà Cửa",
        categoryId: "home_decor",
        parentCategoryId: "home_furniture",
        level: 2,
      },
    ],
  },
  //   {
  //     name: "Trẻ Em",
  //     categoryId: "kids",
  //     level: 1,
  //     // Đây là ví dụ về danh mục không có cấp 2
  //   },
  //   {
  //     name: "Sách & Văn Phòng Phẩm",
  //     categoryId: "books_stationery",
  //     level: 1,
  //   },
  //   {
  //     name: "Thể Thao & Dã Ngoại",
  //     categoryId: "sports_outdoors",
  //     level: 1,
  //   },
];
