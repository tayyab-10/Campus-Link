import { legacy_createStore as createStore, combineReducers, applyMiddleware, compose } from "redux";
import {thunk} from "redux-thunk"; // Corrected import
import { forgotPasswordReducer, UpdateProfileReducer, userReducer } from "../Reducers/userReducer";
import { formreducer, GetformReducer } from "../Reducers/FormReducers";
import { createSocietyReducer, singleSocietyReducer, societiesReducer, SocietyReducer } from "../Reducers/SocietyReducer";
import { ResponseReducer } from "../Reducers/ResponseReducer";
import { EventReducer, GetUserEventReducer } from "../Reducers/EventReducer";
import { ChannelReducer, GetChannelReducer } from "../Reducers/ChannelReducers";

// Combine all your reducers
const reducer = combineReducers({
    User: userReducer,
    forgotpassword: forgotPasswordReducer,
    Inductionform:formreducer,
    GetForm:GetformReducer,
    GetSocieties:societiesReducer,
    UserResponse:ResponseReducer,
    SingleSocietyReducer:singleSocietyReducer,
    CreateSociety:createSocietyReducer,
    createEvent:EventReducer,
    getuserEvents:GetUserEventReducer,
    UpdateUserProfile:UpdateProfileReducer,
    getChannels:GetChannelReducer,
    createChannel:ChannelReducer

});

// Middleware array, with thunk middleware
const middleware = [thunk];

// Define your initial state, if required
let initialState = {};

// Compose middleware with DevTools if available
const composeEnhancers = window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__ || compose;

const store = createStore(
    reducer,
    initialState,
    composeEnhancers(applyMiddleware(...middleware))
);

export default store;
