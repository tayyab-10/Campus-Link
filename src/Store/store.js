import { legacy_createStore as createStore, combineReducers, applyMiddleware, compose } from "redux";
import { persistStore, persistReducer } from "redux-persist";
import storage from "redux-persist/lib/storage";
import { thunk } from "redux-thunk";
import {
  forgotPasswordReducer, UpdateProfileReducer, userReducer
} from "../Reducers/userReducer";
import {
  formreducer, GetformReducer, GetUserformResponsesbyFormID
} from "../Reducers/FormReducers";
import {
  AddMemberToSociety, createSocietyReducer, singleSocietyReducer,
  societiesReducer, SocietyMembers, SocietyReducer, updateSocietyReducer
} from "../Reducers/SocietyReducer";
import {
  GetResponseReducer, GetSingleSocietyResponses, ResponseReducer, Update_user_response
} from "../Reducers/ResponseReducer";
import {
  EventReducer, GetUserEventReducer, GetUserRegisterEvents, UserEventFeedback
} from "../Reducers/EventReducer";
import { GetSocietyleadsReducer, updateLeadReducer, userRoleInSocietyReducer, userStatusInSocietyReducer } from "../Reducers/MemberReducer";
import {
  AddMemberTeamReducer, GetmemberofteamReducer, teamReducer,
  updateTeamReducer
} from "../Reducers/TeamReducers";
import {
  completedTasksPerMonthReducer,
  CreateTaskReducer, GetAllSocietyTasksReducer, GetTeamTaskReducer, GetUserTaskReducer, tasksCompletedPerMemberReducer, uploadTaskFileReducer
} from "../Reducers/TaskReducer";
import { ChannelReducer, GetChannelReducer } from "../Reducers/ChannelReducers";
import { RegisterSocietyReducer, societyReducer } from "../Reducers/RegisterSocietReducer";
import { notificationReducer } from "../Reducers/notificationReducer";
import { reactionReducer } from "../Reducers/ReactionReducer";
import { channelJoinReducer, channelJoinRequestReducer, channelLeaveReducer, channelMembersReducer } from "../Reducers/ChannelMemberReducer";
import { PostReducer } from "../Reducers/PostReducers";


// 1. Combine all reducers
const appReducer = combineReducers({
  User: userReducer,
  forgotpassword: forgotPasswordReducer,
  Inductionform: formreducer,
  GetForm: GetformReducer,
  GetSocieties: societiesReducer,
  UserResponse: ResponseReducer,
  SingleSocietyReducer: singleSocietyReducer,
  CreateSociety: createSocietyReducer,
  SocietyEvents: EventReducer,
  getuserEvents: GetUserEventReducer,
  UpdateUserProfile: UpdateProfileReducer,
  GetSocietyMembers: SocietyMembers,
  GetSocietyLeads: GetSocietyleadsReducer,
  GetUserReponses: GetResponseReducer,
  GetSingleSocietyUserResponses: GetSingleSocietyResponses,
  GetFormResponsesByFormId: GetUserformResponsesbyFormID,
  AddMembertoSociety: AddMemberToSociety,
  UpdateUserResponseStatus: Update_user_response,
  UpdateLeadReducer: updateLeadReducer,
  CreateTeams: teamReducer,
  TeamMember: AddMemberTeamReducer,
  TaskReducer: CreateTaskReducer,
  uploadTaskAttachement: uploadTaskFileReducer,
  getTeamMembers: GetmemberofteamReducer,
  GetUserTask: GetUserTaskReducer,
  GetTeamTasks: GetTeamTaskReducer,
  updateSocietyReducer: updateSocietyReducer,
  getChannels: GetChannelReducer,
  channel: ChannelReducer,
  GetuserREgisterEvents: GetUserRegisterEvents,
  userEventFeedback: UserEventFeedback,
  RequestSocitey: societyReducer,
  TaskCompletedPerMonth:completedTasksPerMonthReducer,
  TasksCompletedPerMember:tasksCompletedPerMemberReducer,
  Notification: notificationReducer,
  reaction:reactionReducer,
  channelJoin:channelJoinReducer,
  getChannelMember:channelMembersReducer,
  channelLeave:channelLeaveReducer,
  channelJoinRequest:channelJoinRequestReducer,
  GetUserStatusInSociety:userStatusInSocietyReducer,
  Post: PostReducer,
  updateTeam:updateTeamReducer,
  SocietyTasks:GetAllSocietyTasksReducer
});

// Root reducer that resets all state on LOGOUT_USER
const rootReducer = (state, action) => {
  if (action.type === 'LOGOUT_USER') {
    state = undefined;
  }
  return appReducer(state, action);
};

// 2. Persist Config
const persistConfig = {
  key: "root",
  storage,
  whitelist: ["User"],
};

// 3. Persisted reducer
const persistedReducer = persistReducer(persistConfig, rootReducer);

// 4. Middlewares
const middleware = [thunk];

// 5. Compose enhancers
const composeEnhancers = window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__ || compose;

// 6. Initial state
const initialState = {};

// 7. Create store
const store = createStore(
  persistedReducer,
  initialState,
  composeEnhancers(applyMiddleware(...middleware))
);

// 8. Create persistor
const persistor = persistStore(store);

// 9. Export both
export { store, persistor };
