import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import {
  createQuestionAPI,
  getUserQuestionsAPI,
  getAllQuestionsAPI,
  getAllTopicQuestionsAPI,saveAnswerAPI,flagAPI
} from "./questionAPI";

const initialState = {
  questions: [],
  questionList:[],
  topicQuestions:[],
  topicQuestion:[],
  topic: "",
  loading: false,
  error: null,
  questionsCreated: false,
};

//
// ✅ CREATE QUESTION (local state push)
//
export const createQuestion = createAsyncThunk(
  "question/create",
  async (data, thunkAPI) => {
    try {
      return data;
    } catch (err) {
      return thunkAPI.rejectWithValue("Error");
    }
  }
);

//
// ✅ SUBMIT QUESTIONS (API call)
//
export const submitQuestions = createAsyncThunk(
  "question/submit",
  async (data, thunkAPI) => {
    try {
      const res = await createQuestionAPI(data);
      return res.data;
    } catch (err) {
      return thunkAPI.rejectWithValue("Error");
    }
  }
);

//
// ✅ GET USER QUESTIONS
//
export const getUserQuestions = createAsyncThunk(
  "question/getUser",
  async (_, thunkAPI) => {
    try {
      const res = await getUserQuestionsAPI();
      return res.data;
    } catch (err) {
      return thunkAPI.rejectWithValue("Error");
    }
  }
);

//
// ✅ GET ALL QUESTIONS (NEW)
//
export const getAllQuestions = createAsyncThunk(
  "question/getAll",
  async (_, thunkAPI) => {
    try {
      console.log("getAll")
      const res = await getAllQuestionsAPI();

      console.log("res-data-")
      return res.data;
    } catch (err) {
      return thunkAPI.rejectWithValue("Error fetching questions");
    }
  }
);

export const getTopicQuestions = createAsyncThunk(
  "question/topicquestions",
  async (data, thunkAPI) => {
    try {
     
      const res = await getAllTopicQuestionsAPI(data);
      console.log("res-data-")
      return res.data;
    } catch (err) {
      return thunkAPI.rejectWithValue("Error fetching questions");
    }
  }
);
export const updateTopicAnswer = createAsyncThunk(
  "question/topicanswers",
  async (data, thunkAPI) => {
    try {
     
      const res = await saveAnswerAPI(data);
      console.log("res-data-")
      return res.data;
    } catch (err) {
      return thunkAPI.rejectWithValue("Error fetching questions");
    }
  }
);
export const updateTopicAnswerFlag = createAsyncThunk(
  "question/topicanswersflag",
  async (data, thunkAPI) => {
    try {
     // console.log("data",data)
      const res = await flagAPI(data);
      // console.log("res-data-")
      return res.data;
    } catch (err) {
      return thunkAPI.rejectWithValue("Error fetching questions");
    }
  }
);
//
// ✅ SLICE
//
const questionSlice = createSlice({
  name: "question",
  initialState,
  // reducers: {},

    // ✅ NORMAL REDUCERS HERE
  reducers: {
    saveAnswer: (state, action) => {
      const {questionIndex,option,id,optid,questionId } = action.payload;
     // console.log("qindex",questionIndex,option,id,optid,questionId)
      //console.log("state.t",state.topicQuestion)
      // state.answers[questionIndex] = answer;
    },

    resetAnswers: (state) => {
      state.answers = {};
    }
  },
  extraReducers: (builder) => {
    builder

      // ✅ CREATE QUESTION
      .addCase(createQuestion.pending, (state) => {
        state.loading = true;
      })
      .addCase(createQuestion.fulfilled, (state, action) => {
        state.loading = false;
        state.questions.push(action.payload);
      })
      .addCase(createQuestion.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // ✅ SUBMIT QUESTIONS
      .addCase(submitQuestions.pending, (state) => {
        state.loading = true;
      })
      .addCase(submitQuestions.fulfilled, (state, action) => {
        state.loading = false;
        state.questions.push(action.payload);
        state.questionsCreated = true;
      })
      .addCase(submitQuestions.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // ✅ GET USER QUESTIONS
      .addCase(getUserQuestions.pending, (state) => {
        state.loading = true;
      })
      .addCase(getUserQuestions.fulfilled, (state, action) => {
        state.loading = false;
        state.questions = action.payload;
      })
      .addCase(getUserQuestions.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // ✅ GET ALL QUESTIONS (YOUR PART - COMPLETE)
      .addCase(getAllQuestions.pending, (state) => {
        state.loading = true;
      })
      .addCase(getAllQuestions.fulfilled, (state, action) => {
        console.log("actions",action)
        state.loading = false;
        state.questionList = action.payload; // overwrite
      })
      .addCase(getAllQuestions.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

         // ✅ GET ALL QUESTIONS (YOUR PART - COMPLETE)
      .addCase(getTopicQuestions.pending, (state) => {
        state.loading = true;
      })
      .addCase(getTopicQuestions.fulfilled, (state, action) => {
        console.log("actions",action.payload.data)
        state.loading = false;
        state.topicQuestion = [...action.payload.data]; // overwrite
      })
      .addCase(getTopicQuestions.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload.data;
      })
      .addCase(updateTopicAnswer.fulfilled, (state, action) => {
  console.log("Saved to backend", action.payload);
  // action.payload["data"] = action.payload.question
  // console.log("actionp",action.payload)
  state.topicQuestion = [...action.payload.data]
})

.addCase(updateTopicAnswer.rejected, (state, action) => {
  console.log("API failed", action.payload);
})
    .addCase(updateTopicAnswerFlag.fulfilled, (state, action) => {
  console.log("Saved to backend related to flag", action.payload);
  // action.payload["data"] = action.payload.question
  // console.log("actionp",action.payload)
  state.topicQuestion = [...action.payload.data]
})
.addCase(updateTopicAnswerFlag.rejected, (state, action) => {
  console.log("API failed", action.payload);
})
  },
});
export const { saveAnswer, resetAnswers } = questionSlice.actions;
export default questionSlice.reducer;