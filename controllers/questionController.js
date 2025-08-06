const Question = require("../models/question");

// ✅ Add Question

const addQuestion = async (req, res) => {
    const {question,answer } = req.body;
    try{
        console.log("question",question);
        console.log("answer", answer);
        if(!question || !answer) {
            return res.status(400).json({ msg: "Question and Answer are required"});
        }
        const newQuestion = new Question({ question, answer});
        await newQuestion.save();
        res.status(201).json({ msg: "Question added successfully", question: newQuestion});
    } catch(error){
        res.status(500).json({ error: error.message});
    }
};


// get all question

const getAllQuestions = async (req, res) => {
  try {
    const questions = await Question.find({ status: 'active' });
    res.json(questions);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};



// get single question by id

const getQuestionById = async (req, res) => {
  try {
    const question = await Question.findById(req.params.id);
    if (!question) return res.status(404).json({ msg: "Question not found" });
    res.json(question);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


// update question

const updateQuestion = async (req, res) => {
  const { question, answer } = req.body;
  try {
    const updated = await Question.findByIdAndUpdate(
      req.params.id,
      { question, answer },
      { new: true }
    );
    res.json({ msg: "Question updated", question: updated });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


// delete question

const deleteQuestion = async (req, res) => {
  try {
    const updated = await Question.findByIdAndUpdate(
      req.params.id,
      { status: 'inactive' },
      { new: true }
    );
    res.json({ msg: "Question soft-deleted", question: updated });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};  


module.exports = {
  addQuestion,
  getAllQuestions,
  getQuestionById,
  updateQuestion,
  deleteQuestion
};
