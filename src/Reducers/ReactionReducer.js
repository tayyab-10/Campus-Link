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

export const reactionReducer = (state = { messages: [] }, action) => {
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
    messages: state.messages.map(message => {
      if (message._id !== action.payload.messageId) return message;
      // Remove any previous reaction by this user, then add the new one
      const userId = action.payload.reaction.userId._id || action.payload.reaction.userId;
      const filteredReactions = (message.reactions || []).filter(
        r => (r.userId._id || r.userId) !== userId
      );
      return {
        ...message,
        reactions: [...filteredReactions, action.payload.reaction]
      };
    })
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

    case FETCH_REACTIONS_SUCCESS: {
      // If the message exists, update its reactions; otherwise, add it
      const msgIdx = state.messages.findIndex(m => m._id === action.payload.messageId);
      let newMessages;
      if (msgIdx !== -1) {
        newMessages = state.messages.map(message =>
          message._id === action.payload.messageId
            ? { ...message, reactions: action.payload.reactions }
            : message
        );
      } else {
        // Add a new message entry with reactions
        newMessages = [
          ...state.messages,
          { _id: action.payload.messageId, reactions: action.payload.reactions }
        ];
      }
      return {
        ...state,
        loading: false,
        messages: newMessages
      };
    }

case SOCKET_ADD_REACTION:
  return {
    ...state,
    messages: state.messages.map(message => {
      if (message._id !== action.payload.messageId) return message;
      const userId = action.payload.reaction.userId._id || action.payload.reaction.userId;
      const filteredReactions = (message.reactions || []).filter(
        r => (r.userId._id || r.userId) !== userId
      );
      return {
        ...message,
        reactions: [...filteredReactions, action.payload.reaction]
      };
    })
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