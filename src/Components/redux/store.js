import { legacy_createStore as createStore, combineReducers } from "redux";
import { authReducer } from "./AuthReducer";
import { movieReducer } from "./MovieReducer";
// import { MovieReducer } from "./MovieReducer";

const rootReducer = combineReducers({
  auth: authReducer,
  movies: movieReducer,
});

const store = createStore(rootReducer);

export default store;
