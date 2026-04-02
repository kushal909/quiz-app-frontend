import axios from "axios";

// const API = axios.create({
//   baseURL: "http://localhost:5000/api",
// });

// Attach token (if login added later)
// API.interceptors.request.use((req) => {
//     console.log("Req-s-",req)
//   const token = localStorage.getItem("token");
//   if (token) {
//     req.headers.Authorization = `Bearer ${token}`;
//   }
//   return req;
// });
const API = axios.create({
  baseURL: "http://localhost:5000/api",
});

export const createQuestionAPI = (data) => {
  const token = localStorage.getItem("token");
  return API.post("/questions", data, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
};

export const getUserQuestionsAPI = () =>{

  return   API.get("/questions/user");
}

// import axios from "axios";

// const API = "http://localhost:5000/api";

export const getAllQuestionsAPI = async () => {
  // const token = JSON.parse(localStorage.getItem("token"));
  const token = localStorage.getItem("token");
  console.log("token--",token)
  return API.get("/questions/quizes", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
};

export const getAllTopicQuestionsAPI = async (data) => {
  // const token = JSON.parse(localStorage.getItem("token"));

  let id = data
  const token = localStorage.getItem("token");
  let userInfo = localStorage.getItem("userData")
  userInfo = JSON.parse(userInfo)
  console.log("userInfo",userInfo)
  console.log("token--",token)
  return API.get(`/questions/quizes/${id}/${userInfo._id}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
};

export const saveAnswerAPI = async (data) => {
  const token = localStorage.getItem("token");
  let userInfo = localStorage.getItem("userData");
  userInfo = JSON.parse(userInfo);
  const { id, questionIndex, option,optid,questionId } = data;
  console.log("id, questionIndex, option ",optid )
  return API.put(
    `/questions/quizes/${id}`,
    {
      questionIndex,
      option,
      questionId,
      optid   // ✅ body goes here
    },
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );
};
export const flagAPI = async (data) => {
  const token = localStorage.getItem("token");
  let userInfo = localStorage.getItem("userData");
  userInfo = JSON.parse(userInfo);
  const { id, currentIndex,optid} = data;
  //console.log("id, questionIndex, option ",currentIndex,id)
  return API.put(
    `/questions/quizes/flag/${id}`,
    {
      currentIndex,optid
      // ✅ body goes here
    },
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );
};