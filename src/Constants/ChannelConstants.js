export const CREATE_CHANNEL_REQUEST = "CREATE_CHANNEL_REQUEST";
export const CREATE_CHANNEL_SUCCESS = "CREATE_CHANNEL_SUCCESS";
export const CREATE_CHANNEL_FAIL = "CREATE_CHANNEL_FAIL";

export const GET_CHANNEL_REQUEST = "CREATE_CHANNEL_REQUEST";
export const GET_CHANNEL_SUCCESS = "CREATE_CHANNEL_SUCCESS";
export const GET_CHANNEL_FAIL = "CREATE_CHANNEL_FAIL";
export const GET_USER_CHANNELS_REQUEST = "GET_USER_CHANNELS_REQUEST";
export const GET_USER_CHANNELS_SUCCESS = "GET_USER_CHANNELS_SUCCESS";
export const GET_USER_CHANNELS_FAIL = "GET_USER_CHANNELS_FAIL";


export const CLEAR_ERRORS = "CLEAR_ERRORS";

export const channelInputs = [
  {
    name: "channelName",
    type: "text",
    placeholder: "Enter Channel Name",
    required: true,
  },
  {
    name: "description",
    type: "text",
    placeholder: "Enter Description",
  },
  {
    name: "channelType",
    type: "select",
    placeholder: "Enter Channel Type",
    options: [
      {
        name: "General",
        label: "General",
        value: "general",
      },
      {
        name: "Annoucements",
        label: "Annoucements",
        value: "annoucements",
      },
      {
        name: "Events",
        label: "Events",
        value: "events",
      },
    ],
    required: false,
  },
  {
    name: "isPrivate",
    type: "radio",
    placeholder: "What to make this channel private?",
    options: [
      {
        name: "Yes",
        value: "yes",
      },
      {
        name: "No",
        value: "no",
      },
    ],
    required: false,
  },
];
