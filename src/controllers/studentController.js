const db = require("../config/db.js");

//GET ALL STUDENTS
exports.getStudents = (req, res) => {
    const sql = "SELECT * from students";
    db.query(sql, (err, result) => {
        if (err) {
            return res.status(500).json({
                message: "Database error",
                error: err
            });
        }
        res.json(result);
    });
};

//GET STUDENT BY ID
exports.getStudentById = (req, res) => {
    const { id } = req.params;
    const sql = "SELECT * from students where id = ?";
    db.query(sql, [id], (err, result) => {
        if (err) {
            return res.status(500).json({
                message: "Database error",
                error: err
            });
        }
        if (result.length === 0) {
            return res.status(404).json({
                message: "Student not found"
            });
        }
        res.json(result[0]);
    });

};

//CREATE STUDENT 
exports.createStudent = (req, res) => {
    const { name, email, age, course } = req.body;
    const sql = "INSERT INTO students(name, email, age, course) VALUES(?,?,?,?)";
    db.query(sql, [name, email, age, course], (err, result) => {
        if (err) {
            return res.status(500).json({
                message: "Database error",
                error: err
            });
        }
        res.status(201).json({
            message: "Student is created",
            id: result.insertId
        });
    });

}

//UPDATE STUDENTS
exports.updateStudents = (req, res) => {
    const { id } = req.params;
    const { name, email, age, course } = req.body;
    const sql = "UPDATE students set name=? , email=?, age=?, course=? where id=?";
    db.query(sql, [name, email, age, course, id], (err, result) => {
        if (err) {
            return res.status(500).json({
                message: "Database error",
                error: err
            });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: "Student not found"
            });
        }
            res.json({
                message: "student updated successfully"
            });
        
    });

}

//DELETE STUDENT
exports.deleteStudentById = (req, res) => {
    const {id} = req.params;
    const sql = "DELETE FROM students where id =?";
    db.query(sql, [id], (err, result)=> {
        if (err) {
            return res.status(500).json({
                message: "Database error",
                error: err
            });
        }
        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: "Student not found"
            });
        }
        res.json({
                message: "student deleted successfully"
            });
    });
}

