import axios from "axios";

// Đăng ký account free trên LocationIQ để lấy API key
// https://locationiq.com/
const API_KEY = "pk.52695213a32dd632f4d96dd715126e6c"; 

export const searchAddress = async (query) => {
  if (!query) return [];
  try {
    const res = await axios.get("https://us1.locationiq.com/v1/search.php", {
      params: {
        key: API_KEY,
        q: query,
        format: "json",
        countrycodes: "vn",     //  chỉ lấy kết quả ở Việt Nam
        addressdetails: 1,      //  để trả chi tiết địa chỉ
      }
    });
    return res.data;
  } catch (err) {
    console.error("API error:", err);
    return [];
  }
};
