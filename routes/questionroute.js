const express = require("express");
const router = express.Router();
const {
  addQuestion,
  getAllQuestions,
  getQuestionById,
  updateQuestion,
  deleteQuestion,
} = require("../controllers/questionController");

// ✅ CRUD routes
router.post("/addquestion", addQuestion);          // POST http://localhost:5001/api/questions/addquestion
router.get("/getallquestion", getAllQuestions);    // GET  http://localhost:5001/api/questions/getallquestion
router.get("/singlequestion/:id", getQuestionById);
router.put("/updatequestion/:id", updateQuestion);
router.delete("/deletequestion/:id", deleteQuestion);

module.exports = router;
