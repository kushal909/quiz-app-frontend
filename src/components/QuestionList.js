import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getUserQuestions } from "../features/question/questionSlice";

const QuestionList = () => {
  const dispatch = useDispatch();
  const { questions, loading } = useSelector((state) => state.question);
  useEffect(() => {
    dispatch(getUserQuestions());
  }, [dispatch]);
  if (loading) return <p>Loading...</p>;
  return (
    <div>
      {questions.map((q, i) => (
        <div key={i}>
          {q.questions.map((item, idx) => (
            <div key={idx}>
              <h3>{item.question}</h3>
              {item.options.map((opt, j) => (
                <p key={j}>{opt}</p>
              ))}
              <strong>Answer: {item.answer}</strong>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
};

export default QuestionList;