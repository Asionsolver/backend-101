const express = require("express");
const PORT = 8000;
const app = express();
app.use(express.json());

app.use((_, __, next) => {
  console.log(`Too many request: ${new Date().toLocaleTimeString()}`);
  next();
});

const books = [
  {
    id: 1,
    name: "Coding is Dead",
    author: "Ashis Kumar Paul",
    price: "500",
  },
  {
    id: 2,
    name: "Javascript is Dead",
    author: "Ashis Kumar Paul",
    price: "1000",
  },
  {
    id: 3,
    name: "React is Dead",
    author: "Ashis Kumar Paul",
    price: "1500",
  },
  {
    id: 4,
    name: "Coding is Dead",
    author: "Ashis Kumar Paul",
    price: "500",
  },
  {
    id: 5,
    name: "Javascript is Dead",
    author: "Ashis Kumar Paul",
    price: "1000",
  },
  {
    id: 6,
    name: "React is Dead",
    author: "Ashis Kumar Paul",
    price: "1500",
  },
];

app.get("/", (req, res) => {
  const resultFiveHundred = books.filter((book) => book.price <= 500);
  const resultOneHundred = books.filter((book) => book.price <= 1000);
  if (req.query.show === "all") {
    return res.json(books);
  } else if (req.query.price === "500") {
    return res.json(resultFiveHundred);
  } else if (req.query.price === "1000") {
    return res.json(resultOneHundred);
  } else {
    return res.json(books);
  }
});

app.post("/book", (req, res, next) => {
  console.log(req.body);
  const book = req.body;
  books.push(book);
  res.json(books);
});

app.listen(PORT, () => {
  console.log("Server is listing on port 8000");
});
