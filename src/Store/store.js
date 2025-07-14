import { legacy_createStore as createStore, combineReducers, applyMiddleware, compose } from "redux";
import {thunk} from "redux-thunk"; // Corrected import
import { forgotPasswordReducer, UpdateProfileReducer, userReducer } from "../Reducers/userReducer";
import { formreducer, GetformReducer } from "../Reducers/FormReducers";
import { AddMemberToSociety, createSocietyReducer, singleSocietyReducer, societiesReducer, SocietyMembers, SocietyReducer, updateSocietyReducer } from "../Reducers/SocietyReducer";
import { GetResponseReducer, GetSingleSocietyResponses, ResponseReducer, Update_user_response } from "../Reducers/ResponseReducer";
import { EventReducer, GetUserEventReducer, GetUserRegisterEvents, UserEventFeedback } from "../Reducers/EventReducer";
import { GetSocietyleadsReducer, updateLeadReducer } from "../Reducers/MemberReducer";
import { AddMemberTeamReducer, GetmemberofteamReducer, teamReducer } from "../Reducers/TeamReducers";
import { CreateTaskReducer, GetTeamTaskReducer, GetUserTaskReducer, uploadTaskFileReducer } from "../Reducers/TaskReducer";
import { ChannelReducer ,GetChannelReducer} from "../Reducers/ChannelReducers";
import { RegisterSocietyReducer, societyReducer } from "../Reducers/RegisterSocietReducer";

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
    SocietyEvents:EventReducer,
    getuserEvents:GetUserEventReducer,
    UpdateUserProfile:UpdateProfileReducer,
    GetSocietyMembers:SocietyMembers,
    GetSocietyLeads:GetSocietyleadsReducer,
    GetUserReponses:GetResponseReducer,
    GetSingleSocietyUserResponses:GetSingleSocietyResponses,
    AddMembertoSociety:AddMemberToSociety,
    UpdateUserResponseStatus:Update_user_response,
    UpdateLeadReducer:updateLeadReducer,
    CreateTeams:teamReducer,
    TeamMember:AddMemberTeamReducer,
    TaskReducer:CreateTaskReducer,
    uploadTaskAttachement:uploadTaskFileReducer,
    getTeamMembers:GetmemberofteamReducer,
    GetUserTask:GetUserTaskReducer,
    GetTeamTasks:GetTeamTaskReducer,
    updateSocietyReducer:updateSocietyReducer,
    getChannels:GetChannelReducer,
    channel:ChannelReducer,
    GetuserREgisterEvents:GetUserRegisterEvents,
    userEventFeedback:UserEventFeedback,
    RequestSocitey:societyReducer
    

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
