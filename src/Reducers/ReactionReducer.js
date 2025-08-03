import {
  ADD_REACTION_REQUEST,
  ADD_REACTION_SUCCESS,
  ADD_REACTION_FAIL,
  REMOVE_REACTION_SUCCESS,
  FETCH_REACTIONS_REQUEST,
  FETCH_REACTIONS_SUCCESS,
  FETCH_REACTIONS_FAIL,
  SOCKET_ADD_REACTION,
  SOCKET_REMOVE_REACTION
} from '../Constants/ReactionConstants';

export const reactionReducer = (state = {}, action) => {
  switch (action.type) {
    case ADD_REACTION_REQUEST:
    case FETCH_REACTIONS_REQUEST:
      return {
        ...state,
        loading: true,
        error: null
      };

    case ADD_REACTION_SUCCESS:
      return {
        ...state,
        loading: false,
        messages: state.messages.map(message =>
          message._id === action.payload.messageId
            ? {
                ...message,
                reactions: [...(message.reactions || []), action.payload.reaction]
              }
            : message
        )
      };

    case REMOVE_REACTION_SUCCESS:
      return {
        ...state,
        loading: false,
        messages: state.messages.map(message =>
          message._id === action.payload.messageId
            ? {
                ...message,
                reactions: (message.reactions || []).filter(
                  reaction => reaction.emoji !== action.payload.emoji || 
                             reaction.userId._id !== action.payload.userId
                )
              }
            : message
        )
      };

    case FETCH_REACTIONS_SUCCESS:
      return {
        ...state,
        loading: false,
        messages: state.messages.map(message =>
          message._id === action.payload.messageId
            ? {
                ...message,
                reactions: action.payload.reactions
              }
            : message
        )
      };

    case SOCKET_ADD_REACTION:
      return {
        ...state,
        messages: state.messages.map(message =>
          message._id === action.payload.messageId
            ? {
                ...message,
                reactions: [...(message.reactions || []), action.payload.reaction]
              }
            : message
        )
      };

    case SOCKET_REMOVE_REACTION:
      return {
        ...state,
        messages: state.messages.map(message =>
          message._id === action.payload.messageId
            ? {
                ...message,
                reactions: (message.reactions || []).filter(
                  reaction => reaction._id !== action.payload.reactionId
                )
              }
            : message
        )
      };

    case ADD_REACTION_FAIL:
    case FETCH_REACTIONS_FAIL:
      return {
        ...state,
        loading: false,
        error: action.payload
      };

    default:
      return state;
  }
};