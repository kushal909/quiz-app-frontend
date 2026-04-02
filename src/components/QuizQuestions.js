import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getAllQuestions, getTopicQuestions,saveAnswer,updateTopicAnswer,updateTopicAnswerFlag } from "../features/question/questionSlice";
// import { saveAnswer } from "../features/question/questionSlice";
import { useParams } from "react-router-dom";
import "./QuizQuestions.css";
const QuizQuestions = () => {
  const dispatch = useDispatch();
  const { questionList, loading, topicQuestion } = useSelector((state) => state.question);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState({});
  let  [questionData,setQuestionData] = useState()
    const { id } = useParams();
    console.log("topic-question",topicQuestion)
  useEffect(() => {
    // dispatch(getAllQuestions());
    // console.log("question-data",topicQuestion[0]?.data[0])
   // setQuestionData(topicQuestion[0].data[0])
  }, []);
useEffect(() => {
  if (id) {
    dispatch(getTopicQuestions(id));
  }

  console.log("topicQ",topicQuestion)
}, [id]);
//   const getQuizInfo = (e,id) => {
//  e.preventDefault();
//     console.log("id",id)
//     let indexData = topicQuestion.findIndex(id)
//     console.log("indexData",indexData)
//     dispatch(getTopicQuestions(id));
//   //  setCurrentIndex(0); // reset to first question
//   };
const getQuizInfo = (e, id) => {
  e.preventDefault();

  console.log("id", id);

  const questions = topicQuestion || [];

  const indexData = questions.findIndex((q) => q._id === id);

  console.log("indexData", indexData);

  setCurrentIndex(indexData); // move to that question

  dispatch(getTopicQuestions(id)); // only if needed
};

  const handleOptionChange = (questionIndex, option,optid,questionId) => {
    console.log("handle option change ",questionIndex,option,id,questionId)
    // setSelectedAnswers({
    //   ...selectedAnswers,
    //   [qIndex]: option,
    // });
    dispatch(saveAnswer({questionIndex,option,id,optid,questionId,topicQuestion}))
    dispatch(updateTopicAnswer({questionIndex,option,id,optid,questionId}))
  };
  const handleFlag= () => {
    console.log("currentIndex",currentIndex,id)
    let optid = topicQuestion[currentIndex]._id
    console.log("optid",optid)
    // console.log("handle option change ",questionIndex,option,id,questionId)
    // // setSelectedAnswers({
    // //   ...selectedAnswers,
    // //   [qIndex]: option,
    // // });
    // dispatch(saveAnswer({questionIndex,option,id,optid,questionId,topicQuestion}))
    // dispatch(updateTopicAnswer({questionIndex,option,id,optid,questionId}))

    dispatch(updateTopicAnswerFlag({currentIndex,id,optid}))
  };
const totalQuestions = topicQuestion.length || 0;
const nextQuestion = () => {
  if (currentIndex < totalQuestions - 1) {
    setCurrentIndex((prev) => prev + 1);
  }
};
const prevQuestion = () => {
  if (currentIndex > 0) {
    setCurrentIndex((prev) => prev - 1);
  }
};
  if (loading) return <p>Loading...</p>;
return (
  <div className="quiz-container">
    {/* LEFT SIDE → QUIZ */}
    <div className="quiz-left">

      {/* {JSON.stringify(topicQuestion[0].data)} */}
{/* 
      {JSON.stringify(questionData)} */}
    {/* current Index {currentIndex} */}
    <div className="quiz-box">
  {topicQuestion?.length > 0 &&
  topicQuestion.length > currentIndex ? (
    <>
      <h3>
        Question {currentIndex + 1}
        {topicQuestion[currentIndex].question}
      </h3>
      <p className="quiz-question">
        {/* {JSON.stringify(topicQuestion[0])} */}
      </p>
{/* {JSON.stringify(topicQuestion[currentIndex+1]) } */}
      {topicQuestion[currentIndex].options?.map((opt, i) => (
        <div key={i} className="quiz-option">
        <label>
     <input
       type="radio"
        name={`q-${currentIndex}`}
         value={opt.text}
           checked= {topicQuestion[currentIndex].youranswer == opt.text}  
    onChange={() => handleOptionChange (i,opt.text,opt._id,topicQuestion[currentIndex]._id)
    }
      />
  {opt.text}

</label>
        </div>
      ))}

  <div className="quiz-nav">
  <button
    className="quiz-btn"
    onClick={prevQuestion}
    disabled={currentIndex === 0}
  >
    ⬅️ Previous
  </button>

  <button
    className="quiz-btn"
    onClick={() =>handleFlag ()}
    // disabled={currentIndex === totalQuestions - 1}
  >
    flag
  </button>
  <button
    className="quiz-btn"
    onClick={nextQuestion}
    disabled={currentIndex === totalQuestions - 1}
  >
    Next ➡️
  </button>
</div>
    </>
  ) : (
    <p>Loading question...</p>
  )}
</div>
    </div>
    {/* RIGHT SIDE → QUESTION NUMBERS */}
    <div className="quiz-right">
      <h3>Questions</h3>
      {/* {JSON.stringify(topicQuestion)} */}
 {topicQuestion.map((q, i) => (
  <button
    key={q._id}
    className={`question-btn ${
  q.marked ? "marked" : q.answered ? "answered"  : ""
}`}
    onClick={(e) => getQuizInfo(e, q._id)}
  >
    {i + 1}
  </button>
))}
    </div>

  </div>
);
};
export default QuizQuestions;