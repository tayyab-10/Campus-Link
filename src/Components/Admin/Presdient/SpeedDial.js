import * as React from 'react';
import useMediaQuery from '@mui/material/useMediaQuery';
import SpeedDial from '@mui/material/SpeedDial';
import SpeedDialAction from '@mui/material/SpeedDialAction';
import { ListAltRounded, Person2Rounded, ShoppingCart, ExitToAppRounded, CreateRounded, CreateOutlined, TheaterComedySharp, Task, AddComment } from '@mui/icons-material';
import { Backdrop } from '@mui/material';
import image from "../../../Assets/Images/ProfilePic.jpg";
import { useNavigate } from 'react-router-dom';
import { Announcement, AssignmentIndOutlined, Create, CreateNewFolder, EventAvailable } from '@material-ui/icons';
import { BellOutlined, ProfileFilled, TeamOutlined } from '@ant-design/icons';
import { useDispatch, useSelector } from 'react-redux';
import CloseIcon from '@mui/icons-material/Close';

import {getSocietyMembers } from '../../../Actions/societyactions';
import { getSelectedSociety } from '../../../Utils/societyStorage';
import { GetAllSocietyTeams } from '../../../Actions/TeamActions';
import { LogoutUser } from '../../../Actions/userActions';
import { Avatar, Badge, message, Typography } from 'antd';
import List from '@mui/material/List';
import ListItemButton from '@mui/material/ListItemButton';
import { fetchNotifications, markNotificationAsRead } from '../../../Actions/NotificationActions';
import Box from '@mui/material/Box';
import { IconButton, Paper } from '@material-ui/core';

export default function UserOptions() {
  const dispatch=useDispatch();
  const [open, setOpen] = React.useState(false);
  const [manualClose, setManualClose] = React.useState(false);
  const [showNotifications, setShowNotifications] = React.useState(false);
  const navigate=useNavigate();

  const {user}=useSelector((state)=>state.User)
  const {members}=useSelector((state)=>state.GetSocietyMembers)
  const {totalteams:teams}=useSelector((state)=> state.CreateTeams)

  const VicePresident = members.filter(member => member.role === 'vice-president');
  const leads = members.filter(member => member.role === 'lead');
  const { notifications = [], error: notificationError } = useSelector((state) => state.Notification);
  const SocietyId = getSelectedSociety();
  // Always use role from members array for current user
  const mySocietyMember = members?.find(m => m.userId?._id === user?._id);
  const mySocietyRole = mySocietyMember?.role?.toLowerCase();

  React.useEffect(() => {
    if (notificationError) {
      message.error(notificationError);
      dispatch({ type: 'CLEAR_ERRORS' });
    }
  }, [notificationError, dispatch]);

  const filteredNotifications = notifications.filter(
    (notification) =>
      notification.userId === user?._id &&
      notification.societyId === SocietyId &&
      !notification.isRead
  );

  const unreadCount = filteredNotifications.length;
  React.useEffect(() => {
    if (SocietyId) {
      dispatch(getSocietyMembers(SocietyId));
      dispatch(GetAllSocietyTeams(SocietyId))
    }
  }, [dispatch, SocietyId]);

  React.useEffect(() => {
    if (user?._id && SocietyId) {
      dispatch(fetchNotifications());
    }
  }, [dispatch, user, SocietyId]);

  React.useEffect(() => {
    window.dispatchEvent(new CustomEvent('speeddial-toggle', { detail: open ? 'open' : 'close' }));
  }, [open]);

   const handleNotificationClick = (notification) => {
              switch (notification.type) {
                case 'event':
                  dispatch(markNotificationAsRead(notification._id));
                  dispatch(fetchNotifications());
                  break;
                case 'message':
                  dispatch(markNotificationAsRead(notification._id));
                  navigate(`/chat`);
                  break;              
                case 'follow':
                case 'unfollow':
                case 'registration':
                  dispatch(markNotificationAsRead(notification._id));
                  dispatch(fetchNotifications());
                  break;
                case 'event-feedback':
                  dispatch(markNotificationAsRead(notification._id));
                  navigate(`/settings`);
                  break;
                case 'share':
                case 'comment':
                case 'like':
                  dispatch(markNotificationAsRead(notification._id));
                  navigate(`/society/${SocietyId}`);
                  break;
                case 'channel_join':
                  dispatch(markNotificationAsRead(notification._id));
                  navigate(`/chat`);
                  break;
               case 'message_reaction': {
                  dispatch(markNotificationAsRead(notification._id));
                  // Prefer channelId from notification, fallback to /chat
                  const channelId = notification.channelId || notification.data?.channelId;
                  const messageId = notification.data?.messageId;
                  if (channelId && messageId) {
                    // If your chat route supports scrolling to a message, pass messageId as state or param
                    navigate(`/chat/${channelId}`, { state: { highlightMessageId: messageId } });
                  } else if (channelId) {
                    navigate(`/chat/${channelId}`);
                  } else {
                    navigate(`/chat`);
                  }
                  break;
                }
                case 'task':
                case 'task-complete':
                  dispatch(markNotificationAsRead(notification._id));
                  navigate(`/${user.role}/assign-task`);
                  break;
                default:
                  dispatch(markNotificationAsRead(notification._id));
                  break;
              }
              setShowNotifications(false);
              setOpen(false);
            };

  const options = [
  // Common options for all roles
  { icon: <ProfileFilled />, name: 'Profile', func: Profile },
  
  // Role-specific options
  ...(mySocietyRole === "vice-president" ? [
     ...(SocietyId && leads?.length < teams?.length ? [
      { icon: <TeamOutlined />, name: 'Approve Request', func: approveReq }
    ] : []),
    { icon: <Create />, name: 'Create Leads', func: CreateLeads },
    { icon: <TeamOutlined />, name: 'Create Teams', func: CreateTeams },
    { icon: <AssignmentIndOutlined />, name: 'Assign Tasks', func: AssignTasksVP },
    { icon: <EventAvailable />, name: 'Create Events', func: CreateEventVP },
    { icon: <Announcement />, name: 'Create Induction Form', func: CreateInductionFormVP },
  ] : []),
  
  // Admin/President specific options
  ...(mySocietyRole === "admin" ? [
    ...(SocietyId && (VicePresident?.length === 0 || leads?.length < teams?.length) ? [
      { icon: <TeamOutlined />, name: 'Approve Request', func: approveReq }
    ] : []),
    { icon: <AssignmentIndOutlined />, name: 'Assign Tasks', func: AssignTasks },
    { icon: <TeamOutlined />, name: 'Create Teams', func: CreateTeams },
    { icon: <Create />, name: 'Create Leads', func: CreateLeads },
    // { icon: <AddComment />, name: 'Add Members', func: AddMembers },
    { icon: <Announcement />, name: 'Create Induction Form', func: CreateInductionFormAdmin },
  ] : []),
  
  // Common option for logouts
  { icon: <ExitToAppRounded />, name: 'Logout', func: logout },
].filter(option => option !== null && option !== undefined);
  function logout(){
    dispatch(LogoutUser())
    message.success("Logout Successfully")
    navigate("/")
  }
  // Vice President navigation functions
  function CreateLeads(){
    navigate("/leads")
  }
  function CreateTeams(){
    navigate("/teams")
  }
  function AssignTasksVP(){
    navigate("/vice-president/assign-task")
  }
  function CreateEventVP(){
    navigate("/vice-president/events")
  }
  function CreateInductionFormVP(){
    navigate("/vice-president/induction-form")
  }

  // Admin/President navigation functions
  function approveReq(){
    navigate("/president/induction-responses")
  }
  // function AddMembers(){
  //   navigate("/addMember")
  // }
  function Profile(){
    navigate(`/profile-details`)
  }
 function CreateInductionFormAdmin(){
    navigate("/induction-form")
  }
  function AssignTasks(){
    navigate("/president/assign-task")
  }
  const closeNotifications = React.useCallback(() => {
    setShowNotifications(false);
    setManualClose(true); // mark that user closed it manually
    setOpen(false);
  }, []);


  // Custom avatar with blue bg and image filling circle
  const CustomAvatar = (
   
      <img
        src={user?.avatar?.url}
        alt="User Avatar"
        style={{
          width: 56,
          height: 56,
          borderRadius: '50%',
          objectFit: 'cover',
        }}
      />
  );

  return (
    <>
      <Backdrop
        open={open}
        sx={{
          zIndex: 10,
          color: '#fff',
          backgroundColor: 'rgba(0, 0, 0, 0.5)',
        }}
      />
      <Box
        sx={{
          position: 'fixed',
          top: { xs: '2vmax', sm: '1vmax' },
          right: { xs: '2vmax', sm: '3vmax' },
          zIndex: 11,
        }}
        onMouseEnter={() => {
  if (unreadCount > 0 && !manualClose) {
    setShowNotifications(true);
  }
}}
        // onMouseLeave={() => setShowNotifications(false)}
      >
        {showNotifications && unreadCount > 0 ? (
  <Paper
     sx={{
              position: 'absolute',
              top: { xs: '5vmax', sm: '4vmax' },
              right: '0',
              width: { xs: 320, sm: 380 },
              maxHeight: 400,
              overflowY: 'auto',
              zIndex: 1200,
              borderRadius: '12px',
              boxShadow: '0 10px 40px rgba(0, 0, 0, 0.15)',
              bgcolor: 'background.paper',
              border: '1px solid rgba(0, 0, 0, 0.08)',
              '&::before': {
                content: '""',
                position: 'absolute',
                top: '-8px',
                right: '20px',
                width: '16px',
                height: '16px',
                bgcolor: 'background.paper',
                transform: 'rotate(45deg)',
                borderLeft: '1px solid rgba(0, 0, 0, 0.08)',
                borderTop: '1px solid rgba(0, 0, 0, 0.08)',
              }
            }}
  >
    {/* Header */}
    <Box
      sx={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        p: 2,
        borderBottom: '1px solid',
        borderColor: 'divider',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        color: 'white',
        borderTopLeftRadius: '12px',
        borderTopRightRadius: '12px',
        position: 'sticky',
        top: 0,
        zIndex: 10,
      }}
    >
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
        <BellOutlined style={{ fontSize: '20px' }} />
        <Typography variant="h6" sx={{ fontWeight: 600, fontSize: '1.1rem' }}>
          Notifications ({unreadCount})
        </Typography>
      </Box>
      <IconButton 
        onClick={closeNotifications}
        sx={{ color: 'white', '&:hover': { bgcolor: 'rgba(255, 255, 255, 0.1)' } }}
      >
        <CloseIcon />
      </IconButton>
    </Box>

    {/* Notifications List */}
    <List sx={{ p: 1 }}>
      {filteredNotifications.map((notification) => (
        <ListItemButton
          key={notification._id}
          onClick={() => handleNotificationClick(notification)}
          sx={{
            borderBottom: '1px solid',
            borderColor: 'divider',
            py: 1.5,
            px: 2,
            borderRadius: '8px',
            mb: 0.5,
            transition: 'all 0.2s ease',
            alignItems: 'flex-start',
            display: 'flex',
            minWidth: 0,
            '&:hover': { 
              bgcolor: 'primary.light',
              transform: 'translateX(2px)',
              '& .notification-content': {
                color: 'white'
              }
            },
            '&:last-child': {
              borderBottom: 'none',
              mb: 0
            }
          }}
        >
          <Avatar
            sx={{
              width: 40,
              height: 40,
              bgcolor: getNotificationColor(notification.type),
              color: 'white',
              fontWeight: 'bold',
              fontSize: '14px',
              mr: 2,
              flexShrink: 0
            }}
          >
            {getNotificationIcon(notification.type)}
          </Avatar>
          <Box sx={{ 
            flex: 1, 
            minWidth: 0,
            overflow: 'hidden' 
          }}>
            <Typography
              variant="subtitle1"
              className="notification-content"
              sx={{
                fontWeight: 600,
                fontSize: '14px',
                color: 'text.primary',
                mb: 0.5,
                lineHeight: 1.3,
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                whiteSpace: 'nowrap',
                width: '100%'
              }}
            >
              {notification.title}
            </Typography>
            <Typography
              variant="body2"
              className="notification-content"
              sx={{
                fontSize: '13px',
                color: 'text.secondary',
                lineHeight: 1.4,
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                display: '-webkit-box',
                WebkitLineClamp: 2,
                WebkitBoxOrient: 'vertical',
                maxWidth: '100%'
              }}
            >
              {notification.message}
            </Typography>
            <Typography
              variant="caption"
              sx={{
                display: 'block',
                mt: 0.5,
                color: 'text.disabled',
                fontSize: '11px'
              }}
            >
              {new Date(notification.createdAt).toLocaleDateString()}
            </Typography>
          </Box>
        </ListItemButton>
      ))}
    </List>
    {filteredNotifications.length === 0 && (
      <Box sx={{ p: 3, textAlign: 'center', color: 'text.secondary' }}>
        <BellOutlined sx={{ fontSize: 48, opacity: 0.5, mb: 2 }} />
        <Typography variant="body2">No unread notifications</Typography>
      </Box>
    )}
  </Paper>
)  : (
          <SpeedDial
            ariaLabel="User SpeedDial"
            onClose={() => setOpen(false)}
            onOpen={() => setOpen(true)}
            sx={{
              position: 'relative',
              zIndex: 11,
            }}
            direction="down"
            open={open}
            icon={
              <Badge
                count={unreadCount > 0 ? unreadCount : null}
                offset={[-8, 8]}
                color="red"
                style={{ zIndex: 12 }}
              >
                {CustomAvatar}
              </Badge>
            }
          >
            {options.map((action) => (
          <SpeedDialAction
            key={action.name}
            onClick={action.func}
            icon={action.icon}
            tooltipTitle={action.name}
            tooltipOpen={window.innerWidth <= 600 ? true : false}
          />
        ))}
          </SpeedDial>
        )}
      </Box>
    </>
  );
}

function getNotificationIcon(type) {
  switch (type) {
    case 'event':
      return '📅';
    case 'message':
      return '💬';
    case 'comment':
      return '💭'; // or '📝'
    case 'like':
      return '❤️';
    case 'follow':
      return '👤';
    case 'unfollow':
      return '🚫'; // or '👤❌'
    case 'task':
      return '✅';
    case 'task-complete':
      return '🎉'; // A more celebratory icon for completion
    case 'registration':
      return '📝'; // or '✅'
    case 'event-feedback':
      return '⭐'; // or '📋'
    case 'share':
      return '🔄';
    case 'channel_join':
      return '👥';
    case 'message_reaction':
      return '👍'; // A generic reaction icon
    case 'announcement': // Kept for backward compatibility
      return '📢';
    default:
      return '🔔';
  }
}

// Helper function to get notification color based on type
function getNotificationColor(type) {
  switch (type) {
    case 'event':
      return '#ff6b6b'; // Red
    case 'message':
      return '#4ecdc4'; // Teal
    case 'comment':
      return '#a17fe0'; // Purple
    case 'like':
      return '#e84a84'; // Pink
    case 'follow':
      return '#54a0ff'; // Bright Blue
    case 'unfollow':
      return '#b2bec3'; // Light Grey
    case 'task':
      return '#45b7d1'; // Blue
    case 'task-complete':
      return '#2ecc71'; // Green
    case 'registration':
      return '#f39c12'; // Orange
    case 'event-feedback':
      return '#f368e0'; // Magenta
    case 'share':
      return '#1dd1a1'; // Greenish Cyan
    case 'channel_join':
      return '#5f27cd'; // Dark Purple
    case 'message_reaction':
      return '#ff9f43'; // Yellow-Orange
    case 'announcement': // Kept for backward compatibility
      return '#f9ca24'; // Yellow
    default:
      return '#95a5a6'; // Grey
  }
}