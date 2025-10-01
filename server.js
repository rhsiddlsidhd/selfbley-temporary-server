const express = require("express");
const app = express();
require("dotenv").config();
const cors = require("cors");

const port = 8080;
const CLIENT_ID = process.env.NAVER_CLIENT_ID;
const CLIENT_SECRET = process.env.NAVER_CLIENT_SECRET;
app.use(cors());

const FetchNaverApiBook = async (q) => {
  const res = await fetch(
    `https://openapi.naver.com/v1/search/book.json?query=${q}`,
    {
      method: "GET",
      headers: {
        "X-Naver-Client-Id": CLIENT_ID,
        "X-Naver-Client-Secret": CLIENT_SECRET,
      },
    }
  );

  const data = await res.json();

  if ("errorMessage" in data) {
    throw { status: res.status, message: data.errorMessage };
  }

  return data;
};

app.get("/api/search", async (req, res) => {
  try {
    const query = req.query.q;
    const data = await FetchNaverApiBook(query);

    return res.status(200).json({ success: true, message: "검색 성공", data });
  } catch (e) {
    const { status, message } = e;
    return res.status(status).json({ success: false, message, data: null });
  }
});

app.listen(port, () => console.log(`Server Port ${port}: OPEN`));
