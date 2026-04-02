import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getAllQuestions,getTopicQuestions } from "../features/question/questionSlice";
import { useNavigate } from "react-router-dom";
const QuizList = () => {
  const dispatch = useDispatch();
    const navigate = useNavigate();
  const { questionList, loading,topicQuestion } = useSelector((state) => state.question);
 // console.log("topicQuestion",topicQuestion)
  useEffect(() => {
   // console.log("inside use effect !")
    dispatch(getAllQuestions());
  }, []);
  useEffect(() => {
  if (topicQuestion.length > 0) {
    console.log("inside topic question")
    navigate("/quizquestions");
  }
}, [topicQuestion, navigate]); // ✅ include navigate
  let getQuizInfo =(id) =>{
    //dispatch(getTopicQuestions(id))
      navigate(`/quizquestions/${id}`);
  }
  if (loading) return <p>Loading...</p>;
  return (
    <div>
        <h1>Quiz lists</h1>
        {/* {JSON.stringify(questionList)} */}
      {questionList.map((q, index) => (
        <div key={index}>
          <h3> <button style={{backgroundColor:"grey"}} onClick ={() =>getQuizInfo(q._id)} >
            {q.topic}</button></h3>
        </div>
      ))}
      topicQuestion : {JSON.stringify(topicQuestion)}
    </div>
  );
};
export default QuizList;