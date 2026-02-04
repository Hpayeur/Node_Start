const controllers = require("../controllers");
const routes = require("express").Router();

routes.get("/", controllers.awesomeFunction);
module.exports = routes;
