import { useDispatch,useSelector } from "react-redux";
import { useState } from "react";
import { createQuestion ,submitQuestions} from "../features/question/questionSlice";

const QuestionForm = () => {
  const dispatch = useDispatch();
    const { questions, loading, error } = useSelector(
    (state) => state.question
  );
  console.log("questions",questions)
  const [form, setForm] = useState({
    question: "",
    optionA: "",
    optionB: "",
    optionC: "",
    optionD: "",
    answer: "",
  });
  let [topic,setTopic] = useState()
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(
      createQuestion(
          {
            question: form.question,
            options: [
              form.optionA,
              form.optionB,
              form.optionC,
              form.optionD,
            ],
            answer: form.answer,
          },
        
      )
    );
    setForm({
      question: "",
      optionA: "",
      optionB: "",
      optionC: "",
      optionD: "",
      answer: "",
    });
  };
  let handleSubmitQuestions =() =>{
    let  obj ={
      topic:topic,
      questions:questions,
    }
    dispatch(submitQuestions(obj
    ))
  }
  return (
    <div> 
<h2>Create quiz</h2>
      <input name ="addtopic" placeholder ="addtopic" onChange ={(e) =>setTopic(e.target.value)} />
      <br></br>
      total Questions :{questions.length} <form onSubmit={handleSubmit}>
      <input name="question" placeholder="Question" onChange={handleChange} value={form.question} /><br></br>
      <input name="optionA" placeholder="Option A" onChange={handleChange} value={form.optionA} /><br></br>
      <input name="optionB" placeholder="Option B" onChange={handleChange} value={form.optionB} /><br></br>
      <input name="optionC" placeholder="Option C" onChange={handleChange} value={form.optionC} /><br></br>
      <input name="optionD" placeholder="Option D" onChange={handleChange} value={form.optionD} /><br></br>
      <input name="answer" placeholder="Correct Answer" onChange={handleChange} value={form.answer} /><br></br>
      <button type="submit">Add Question</button>
    </form> 
    {JSON.stringify(questions)}
         <button onClick ={() =>handleSubmitQuestions()}>Create Quiz</button>  </div>
  
  );
};

export default QuestionForm;