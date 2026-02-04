const controllers = require("../controllers");
const routes = require("express").Router();

routes.get("/", controllers.awesomeFunction);
routes.get("/another", controllers.anotherFunction);
module.exports = routes;
