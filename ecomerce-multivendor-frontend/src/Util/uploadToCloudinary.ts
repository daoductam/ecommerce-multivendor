export const uploadToCloudinary = async (pics: any) => {
  const cloud_name = "ditq5yvke";
  const upload_preset = "muti-eco";

  if (pics) {
    const data = new FormData();
    data.append("file", pics);
    data.append("upload_preset", upload_preset);
    data.append("cloud_name", cloud_name);

    try {
      // 1. Sửa URL: api.cloudinary.com và thêm /image/upload
      const res = await fetch(
        `https://api.cloudinary.com/v1_1/${cloud_name}/image/upload`,
        {
          method: "POST",
          body: data,
        }
      );

      const fileData = await res.json();

      // 2. Kiểm tra log xem Cloudinary trả về gì (thành công hay lỗi)
      console.log("Cloudinary response:", fileData);

      // Nếu có lỗi từ phía Cloudinary (ví dụ sai preset), url sẽ không tồn tại
      if (fileData.error) {
        console.error("Lỗi upload:", fileData.error.message);
        return null;
      }

      return fileData.url.toString();
    } catch (error) {
      console.error("Lỗi mạng hoặc lỗi server:", error);
      return null;
    }
  } else {
    console.log("error: pics not found");
    return null;
  }
};
