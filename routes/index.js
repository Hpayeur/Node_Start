const controllers = require("../controllers");
const routes = require("express").Router();

routes.get("/", controllers.awesomeFunction);
routes.get("/ttech", controllers.anotherFunction);
module.exports = routes;
