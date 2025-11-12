// const express = require("express");
// const helmet = require("helmet");
// const cors = require("cors");
// const morgan = require("morgan");
// const { authLimiter, apiLimiter } = require("./middlewares/rateLimit");

// const authRouter = require("./routes/auth.routes");
// const productsRouter = require("./routes/products.routes");
// const ordersRouter = require("./routes/orders.routes");

// const logger = require("./middlewares/logger");
// const errorHandler = require("./middlewares/errorHandler");

// const config = require("./config/config");

// const app = express();

// if (config.env === "development") {
//   app.use(morgan("dev"));
// } else {
//   app.use(morgan("combined"));
// }

// app.use(helmet());
// app.use(cors());

// app.use(express.json());
// app.use(logger);

// app.use("/api", apiLimiter);
// app.use("/api/auth", authLimiter, authRouter);
// app.use("/api/products", productsRouter);
// app.use("/api/orders", ordersRouter);
// app.get("/health", (req, res) => {
//   res.json({
//     status: "ok",
//     uptime: process.uptime(),
//     timestamp: new Date().toISOString(),
//   });
// });
// app.use(errorHandler);
// module.exports = app;

const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const morgan = require('morgan');
const config = require('./config/config');

const { authLimiter, apiLimiter } = require('./middlewares/rateLimit');

const authRouter = require('./routes/auth.routes')
const productsRouter = require('./routes/products.routes');
const ordersRouter = require('./routes/orders.routes');

const errorHandler = require('./middlewares/errorHandler');

const app = express();

// Middlewares globaux
app.use(helmet());
app.use(cors());
app.use(express.json());
// Logger
if (config.env === 'development') {
  app.use(morgan('dev')); 
} else {
  app.use(morgan('combined')); 
}
// Routes
app.use('/api', apiLimiter);
app.use('/api/auth', authLimiter, authRouter);
app.use('/api/products', productsRouter);
app.use('/api/orders', ordersRouter);
// Route de santé
app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});
// Gestion des erreurs
app.use(errorHandler);

module.exports = app;