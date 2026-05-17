// server.js
import express from 'express';
import courses from "./course.js";
import logger from "./loggers.js";
import validate from './validateQueries.js';
import auth from './auth.js';
const app = express();
const PORT = 3000;
app.use(auth);
app.use(logger);
app.use(validate);
// Route: GET /departments/:dept/courses
app.get('/departments/:dept/courses', (req, res) => {
    console.log(req.params);
    console.log(req.query);
    const { dept } = req.params;
    const { level, minCredits, maxCredits, semester, instructor } = req.query;
    // Implementing the filter logic
    // Hint: Use the filter method to filter the courses array based on the provided criteria
    const find_course= courses.filter((data)=>{
        return(
            data.department.toLowerCase() === dept.toLowerCase() &&
            (!level || data.level=== level) &&
            (!minCredits || data.credits>= Number(minCredits))&&
            (!maxCredits || data.credits<= Number(maxCredits))&&
            (!semester || data.semester=== semester) &&
            (!instructor || data.instructor=== instructor)
        );
    });
    console.log(find_course);
    res.send(find_course);


});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
