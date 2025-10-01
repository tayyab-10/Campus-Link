import {
  CREATE_POST_REQUEST,
  CREATE_POST_SUCCESS,
  CREATE_POST_FAIL,
  GET_POSTS_REQUEST,
  GET_POSTS_SUCCESS,
  GET_POSTS_FAIL,
  TOGGLE_LIKE_REQUEST,
  TOGGLE_LIKE_SUCCESS,
  TOGGLE_LIKE_FAIL,
  DELETE_POST_REQUEST,
  DELETE_POST_SUCCESS,
  DELETE_POST_FAIL,
  ADD_COMMENT_REQUEST,
  ADD_COMMENT_SUCCESS,
  ADD_COMMENT_FAIL,
  DELETE_COMMENT_REQUEST,
  DELETE_COMMENT_SUCCESS,
  DELETE_COMMENT_FAIL,
  SHARE_POST_REQUEST,
  SHARE_POST_SUCCESS,
  SHARE_POST_FAIL,
  GET_POST_REQUEST,
  GET_POST_SUCCESS,
  GET_POST_FAIL,
  GET_SINGLE_POST_REQUEST,
  GET_SINGLE_POST_SUCCESS,
  GET_SINGLE_POST_FAIL
} from "../Constants/PostConstants";

const initialState = {
  posts: [],
  singlePost: null,
  loading: false,
  error: null,
};

export const PostReducer = (state = initialState, action) => {
  switch (action.type) {
    case CREATE_POST_REQUEST:
    case GET_POSTS_REQUEST:
    case TOGGLE_LIKE_REQUEST:
    case DELETE_POST_REQUEST:
    case ADD_COMMENT_REQUEST:
    case DELETE_COMMENT_REQUEST:
    case SHARE_POST_REQUEST:
      case GET_POST_REQUEST:
      return { ...state, loading: true, error: null };
    case GET_SINGLE_POST_REQUEST:
      return { ...state, loading: true, error: null, singlePost: null };

    case CREATE_POST_SUCCESS:
      return { ...state, loading: false, posts: [action.payload, ...state.posts] };
    case GET_POSTS_SUCCESS:
      return { ...state, loading: false, posts: action.payload };
    case TOGGLE_LIKE_SUCCESS:
      return {
        ...state,
        loading: false,
        posts: state.posts.map(post =>
          post._id === action.payload.postId
            ? { ...post, likes: action.payload.likes }
            : post
        ),
      };

    case GET_SINGLE_POST_SUCCESS:
      return {
        ...state,
        loading: false,
        singlePost: action.payload
      };
    case GET_SINGLE_POST_FAIL:
      return {
        ...state,
        loading: false,
        error: action.payload,
        singlePost: null
      };
    case DELETE_POST_SUCCESS:
      return {
        ...state,
        loading: false,
        posts: state.posts.filter(post => post._id !== action.payload),
      };
    case ADD_COMMENT_SUCCESS:
      return {
        ...state,
        loading: false,
        posts: state.posts.map(post =>
          post._id === action.payload.postId
            ? { ...post, comments: action.payload.comments }
            : post
        ),
      };
    case DELETE_COMMENT_SUCCESS:
      return {
        ...state,
        loading: false,
        posts: state.posts.map(post =>
          post._id === action.payload.postId
            ? { ...post, comments: post.comments.filter(c => c._id !== action.payload.commentId) }
            : post
        ),
      };
    case SHARE_POST_SUCCESS:
      return {
        ...state,
        loading: false,
        posts: state.posts.map(post =>
          post._id === action.payload.postId
            ? { ...post, shares: action.payload.shares }
            : post
        ),
      };
    case CREATE_POST_FAIL:
    case GET_POSTS_FAIL:
    case TOGGLE_LIKE_FAIL:
    case DELETE_POST_FAIL:
    case ADD_COMMENT_FAIL:
    case DELETE_COMMENT_FAIL:
    case SHARE_POST_FAIL:
      case GET_POST_FAIL:
      return { ...state, loading: false, error: action.payload };
    default:
      return state;
  }
};
