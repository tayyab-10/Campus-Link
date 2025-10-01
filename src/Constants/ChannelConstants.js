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
    placeholder: "Select Channel Type",
    options: [
      {
        name: "General",
        label: "General",
        value: "general",
      },
      {
        name: "Announcements",
        label: "Announcements",
        value: "announcements",
      },
      {
        name: "Events",
        label: "Events",
        value: "events",
      },
      {
        name: "Random",
        label: "Random",
        value: "random",
      },
      // New suggested channel types:
      {
        name: "Meeting Updates",
        label: "Meeting Updates",
        value: "meeting-updates",
      },
      {
        name: "Project Discussions",
        label: "Project Discussions",
        value: "project-discussions",
      },
      {
        name: "Technical Support",
        label: "Technical Support",
        value: "technical-support",
      },
      {
        name: "Ideas & Brainstorming",
        label: "Ideas & Brainstorming",
        value: "ideas-brainstorming",
      },
      {
        name: "Resources & Materials",
        label: "Resources & Materials",
        value: "resources-materials",
      },
      {
        name: "Interview Preparation",
        label: "Interview Preparation",
        value: "interview-prep",
      },
      {
        name: "Workshop Sessions",
        label: "Workshop Sessions",
        value: "workshop-sessions",
      },
      {
        name: "Social Events",
        label: "Social Events",
        value: "social-events",
      },
      {
        name: "Volunteer Opportunities",
        label: "Volunteer Opportunities",
        value: "volunteer-opportunities",
      },
      {
        name: "Career Opportunities",
        label: "Career Opportunities",
        value: "career-opportunities",
      },
      {
        name: "Feedback & Suggestions",
        label: "Feedback & Suggestions",
        value: "feedback-suggestions",
      },
      {
        name: "Important Links",
        label: "Important Links",
        value: "important-links",
      },
      {
        name: "Emergency Alerts",
        label: "Emergency Alerts",
        value: "emergency-alerts",
      },
      {
        name: "Welcome & Introductions",
        label: "Welcome & Introductions",
        value: "welcome-introductions",
      },
    ],
    required: false,
  },
  {
    name: "isPrivate",
    type: "radio",
    placeholder: "Make this channel private?",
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