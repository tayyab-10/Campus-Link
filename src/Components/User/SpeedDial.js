import * as React from 'react';
import SpeedDial from '@mui/material/SpeedDial';
import SpeedDialAction from '@mui/material/SpeedDialAction';
import { ListAltRounded, Person2Rounded, ShoppingCart, ExitToAppRounded } from '@mui/icons-material';
import { Backdrop, Avatar } from '@mui/material';
import { Badge, message } from 'antd';
import image from '../../Assets/Images/ProfilePic.jpg'; // Ensure this path is correct
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { LogoutUser } from '../../Actions/userActions';

export default function UserOptions() {
  const [open, setOpen] = React.useState(false);
  const navigate = useNavigate();
  const dispatch = useDispatch();


  const { unreadCount } = useSelector(state => state.Notification);
  const { user } = useSelector(state => state.User);

  // Define the options for the SpeedDial actions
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
  navigate(`/profile-details`)
  }

  // Fire a custom event to notify other components (like chatbot) when SpeedDial opens/closes
  React.useEffect(() => {
    window.dispatchEvent(new CustomEvent('speeddial-toggle', { detail: open ? 'open' : 'close' }));
  }, [open]);

  return (
    <>
      <Backdrop
        open={open}
        sx={{
          zIndex: 10,
          color: '#fff',
          backgroundColor: 'rgba(0, 0, 0, 0.5)', // Adjust backdrop color and opacity
        }}
      />
      <SpeedDial
        ariaLabel="User SpeedDial"
        onClose={() => setOpen(false)}
        onOpen={() => setOpen(true)}
        sx={{
          position: 'fixed',
          top: { xs: '2vmax', sm: '1vmax' }, // Responsive top positioning
          right: { xs: '2vmax', sm: '3vmax' }, // Responsive right positioning
          zIndex: 11,
        }}
        direction="down"
        open={open}
        icon={
          <Badge
            count={unreadCount > 0 ? unreadCount : null} // Show badge only if unreadCount is greater than 0
            offset={[-8, 8]} // Adjust badge position (top-right)
            color="red" // Use a clear color for visibility
            style={{ zIndex: 12 }} // Ensure badge is above other elements
          >
            <Avatar
              src={image}
              alt="User Avatar"
              sx={{
                width: { xs: 48, sm: 60 }, // Responsive size for mobile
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
              setOpen(false); // Close SpeedDial on action click
            }}
            icon={action.icon}
            tooltipTitle={action.name}
            tooltipOpen={{ xs: true, sm: false }} // Show tooltips on mobile only
          />
        ))}
      </SpeedDial>
    </>
  );
}