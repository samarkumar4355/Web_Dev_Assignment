const express = require("express");
const router = express.Router();
const employeeController = require("../controllers/employeeController");


router.get("/", (req, res) => {
    res.render("home.ejs"); 
});

router.get("/add", employeeController.renderAddForm);
router.post("/add", employeeController.saveEmployee); 

router.get("/view", employeeController.viewEmployees);

router.get("/edit/:id", employeeController.editForm);
router.post("/update/:id", employeeController.updateEmployee);

router.get("/delete/:id", employeeController.deleteEmployee);

module.exports = router;