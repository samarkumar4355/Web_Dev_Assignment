const Employee = require("../models/employeeModel"); 

const employeeController = {
    renderAddForm: (req, res) => {
        res.render("addEmployee");
    },

    saveEmployee: async (req, res) => {
        try {
            const newEmployee = new Employee(req.body);
            await newEmployee.save(); 
            res.redirect("/view");  
        } catch (err) {
            res.send("Error saving employee: ");
        }
    }, 

    viewEmployees: async (req, res) => {
        try {
            const employees = await Employee.find({}); 
            res.render("viewEmployees", { employees }); 
        } catch (err) {
            res.status(500).send("Error fetching employees: ");
        }
    },

   
    editForm: async (req, res) => {
        try {
            const employee = await Employee.findById(req.params.id);
            res.render("editEmployee", { employee }); 
        } catch (err) {
            res.send("Error loading edit form: ");
        }
    },

    updateEmployee: async (req, res) => {
        try {
            await Employee.findByIdAndUpdate(req.params.id, req.body);
            res.redirect("/view"); 
        } catch (err) {
            res.send("Error updating employee: ");
        }
    },


    deleteEmployee: async (req, res) => {
        try {
            await Employee.findByIdAndDelete(req.params.id);
            res.redirect("/view"); 
        } catch (err) {
            res.send("Error deleting employee: ");
        }
    },


    viewEmployees: async (req, res) => {
        try {
            let query = {};
            if (req.query.department) {
                query = { department: req.query.department };
            }
            const employees = await Employee.find(query);
            res.render("viewEmployees", { employees });
        } catch (err) {
            res.send("Error fetching employees: ");
        }
    }


};

module.exports = employeeController;