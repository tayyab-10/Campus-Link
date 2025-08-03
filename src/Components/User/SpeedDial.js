import * as React from 'react';
import SpeedDial from '@mui/material/SpeedDial';
import SpeedDialAction from '@mui/material/SpeedDialAction';
import { ListAltRounded, Person2Rounded, ShoppingCart, ExitToAppRounded } from '@mui/icons-material';
import { Backdrop, Avatar, Box, Typography, List, ListItem, ListItemText, Paper, IconButton } from '@mui/material';
import { Badge, message } from 'antd';
import image from '../../Assets/Images/ProfilePic.jpg'; // Ensure this path is correct
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchNotifications, markNotificationAsRead, markRead } from '../../Actions/NotificationActions';
import CloseIcon from '@mui/icons-material/Close';
import { getSelectedSociety } from '../../Utils/societyStorage';
import { LogoutUser } from '../../Actions/userActions';

export default function UserOptions() {
  const [open, setOpen] = React.useState(false);
  const [showNotifications, setShowNotifications] = React.useState(false);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  // Select user and notifications from Redux store
  const { user } = useSelector((state) => state.User);
  const { notifications = [] } = useSelector((state) => state.Notification);

  const selectedSocietyId = getSelectedSociety();

  // Filter notifications for logged-in user and selected society
  const filteredNotifications = notifications.filter(
    (notification) =>
      notification.userId === user?._id &&
      notification.societyId === selectedSocietyId &&
      !notification.isRead
  );

  // Calculate unread count
  const unreadCount = filteredNotifications.length;

  // Define SpeedDial actions
  const options = [
    { icon: <Person2Rounded />, name: 'Profile', func: Profile },
    { icon: <ExitToAppRounded />, name: 'Logout', func: logout },
  ];

  function logout(){
       dispatch(LogoutUser())
       message.success("Logout Successfully")
       navigate("/")
    }
  function Profile(){
    navigate(`/${user.name}/${user.role}/ProfileDetails`)
  }

  // Fetch notifications on mount
  React.useEffect(() => {
    if (user?._id && selectedSocietyId) {
      dispatch(fetchNotifications());
    }
  }, [dispatch, user, selectedSocietyId]);

  // Handle notification click
  const handleNotificationClick = (notification) => {
    const encodedName = encodeURIComponent(user?.name || 'User');
    const role = user?.role || 'user';
    if (notification.type === 'event') {
      dispatch(markNotificationAsRead(notification._id));
      navigate(`/${encodedName}/${role}/Profile`);
    } else if (notification.type === 'message') {
      dispatch(markNotificationAsRead(notification._id));
      navigate(`/${encodedName}/${role}/chats`);
    }
    setShowNotifications(false);
    setOpen(false);
  };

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
        onMouseEnter={() => unreadCount > 0 && setShowNotifications(true)}
        onMouseLeave={() => setShowNotifications(false)}
      >
        {/* Notification Slider */}
        {showNotifications && unreadCount > 0 && (
          <Paper
            sx={{
              position: 'absolute',
              top: { xs: '5vmax', sm: '4vmax' },
              right: '0',
              width: { xs: 250, sm: 300 },
              maxHeight: 400,
              overflowY: 'auto',
              zIndex: 12,
              borderRadius: 2,
              boxShadow: 3,
              bgcolor: 'background.paper',
            }}
          >
            <Box
              sx={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                p: 1,
                borderBottom: '1px solid',
                borderColor: 'divider',
              }}
            >
              <Typography variant="h6" sx={{ pl: 1 }}>
                Notifications ({unreadCount})
              </Typography>
              <IconButton onClick={() => setShowNotifications(false)}>
                <CloseIcon />
              </IconButton>
            </Box>
            <List>
              {filteredNotifications.map((notification) => (
                <ListItem
                  key={notification._id}
                  button
                  onClick={() => handleNotificationClick(notification)}
                  sx={{
                    borderBottom: '1px solid',
                    borderColor: 'divider',
                    py: 1,
                    '&:hover': { bgcolor: 'action.hover' },
                  }}
                >
                  <ListItemText
                    primary={notification.title}
                    secondary={notification.message}
                    primaryTypographyProps={{ fontWeight: 'medium', fontSize: { xs: 14, sm: 16 } }}
                    secondaryTypographyProps={{ fontSize: { xs: 12, sm: 14 } }}
                  />
                </ListItem>
              ))}
            </List>
          </Paper>
        )}

        {/* SpeedDial */}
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
              <Avatar
                src={user?.avatar?.url || image}
                alt="User Avatar"
                sx={{
                  width: { xs: 48, sm: 60 },
                  height: { xs: 48, sm: 60 },
                  borderRadius: '50%',
                }}
              />
            </Badge>
          }
        >
          {options.map((action) => (
            <SpeedDialAction
              key={action.name}
              onClick={() => {
                if (action.func) action.func();
                setOpen(false);
              }}
              icon={action.icon}
              tooltipTitle={action.name}
              tooltipOpen={{ xs: true, sm: false }}
            />
          ))}
        </SpeedDial>
      </Box>
    </>
  );
}