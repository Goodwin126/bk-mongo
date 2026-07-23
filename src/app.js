//импортировали экспресс
const express = require("express");

//импортировали dotenv
const dotenv = require("dotenv");

//импортировали cors
const cors = require("cors");

//импортировали mongoose
const mongoose = require("mongoose");

//импортировали роутеры
const userRouter = require("./routes/users");

//импортировали middlewares
const loggerOne = require("./middlewares/loggerOne");

//импортировали body-parser
const bodyParser = require("body-parser");

//функция конфигурации dotenv
dotenv.config();

const app = express();

const port = process.env.PORT || 3000;
const hostname = "127.0.0.1";
const Mongo_URL = "mongodb://localhost:27017/backend";

// Подключение к БД (Асинхронно!)
const connectDB = async () => {
  try {
    // 1. Исправлен протокол: mongodb:// вместо mongoose://
    // 2. Убран callback, используется async/await
    await mongoose.connect(Mongo_URL);
    console.log("Connect to mongoDb");
  } catch (error) {
    console.error("Ошибка подключения к MongoDB:", error);
    process.exit(1); // Завершаем процесс, если БД недоступна
  }
};

connectDB(); // Запускаем подключение

const hellowWorld = (request, response) => {
  response.status(200);
  response.send("hellow world!");
};

//метод для обработки get запроса, он принимает два аргумента: строку с указание адреса запроса и колбек - указывающим на то что нужно делать, когда такой запрос появился
app.get("/", hellowWorld);

//метод для обработки post запроса
app.post("/", (request, response) => {
  response.status(200);
  response.send("hellow from POST!");
});

//use  - метод для применения импортированных функций

app.use(cors());
app.use(loggerOne);
app.use(bodyParser.json());
app.use(userRouter);

// метод прослушивания адреса
app.listen(port, hostname, () => {
  console.log(`Сервер запущен по адресу http://${hostname}:${port}`);
});
