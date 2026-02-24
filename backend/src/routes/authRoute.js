import express from "express";

const routes = express.Router();

routes.get("/signup", (req, res) => {
  res.send("Hello from the backend");
});
routes.get("/signin", (req, res) => {
  res.send("Hello from the signin");
});
routes.get("/login", (req, res) => {
  res.send("Hello from the login");
});
routes.get("/logout", (req, res) => {
  res.send("Hello from the logout");
});

export default routes;