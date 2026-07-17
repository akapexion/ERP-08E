import employee from "../models/employees.js";

const employeeController = {
    addEmployee : async (req, res) => {
        try{
        const { empName, empEmail, empAge } = req.body;

        await employee.insertOne({employee_name : empName, employee_email : empEmail, employee_age : empAge});
        res.send({message : "Employee Inserted Successfully"});
        }
        catch(err){
            console.log(err);
        }
    },
    getEmployees : async (req, res) => {
        try {
            const employees = await employee.find();
            res.send({message : "Data Fetched Successfully", employees});
        }
        catch(err){
            console.log(err);
        }
    },
    deleteEmployee : async (req, res) => {
        try{
            await employee.deleteOne({_id : req.params.id});
            res.send({message : "Employee deleted successfully"});
        }
        catch(err){
            console.log(err);
        }
    }
}

export default employeeController;