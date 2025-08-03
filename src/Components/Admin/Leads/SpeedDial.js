import * as React from 'react';
import SpeedDial from '@mui/material/SpeedDial';
import SpeedDialAction from '@mui/material/SpeedDialAction';
import { ListAltRounded, Person2Rounded, ShoppingCart, ExitToAppRounded } from '@mui/icons-material';
import { Backdrop } from '@mui/material';
import image from "../../../Assets/Images/ProfilePic.jpg";
import { useNavigate } from 'react-router-dom';
import { Announcement, CalendarViewDay, CalendarViewDayRounded, Create, EventAvailable } from '@material-ui/icons';
import { CalendarFilled, ProfileFilled } from '@ant-design/icons';
import { useDispatch, useSelector } from 'react-redux';
import { LogoutUser } from '../../../Actions/userActions';
import { message } from 'antd';



export default function UserOptions() {
  const [open, setOpen] = React.useState(false);
  const navigate=useNavigate();
  const dispatch = useDispatch();

  const {user}=useSelector((state)=>state.User)
  
  // Define the options for the SpeedDial actions
  const options = [
    { icon: <Create />, name: 'Approve Request',func: approveReq},
    { icon: <CalendarFilled />, name: 'View Interviews',func: interviewCalender},
    { icon: <EventAvailable />, name: 'Assign Tasks',func: AssinTasks},
    { icon: <ProfileFilled />, name: 'Profile',func: Profile },
    { icon: <ExitToAppRounded />, name: 'Logout', func: logout },
  ];
  
  function logout(){
       dispatch(LogoutUser())
       message.success("Logout Successfully")
       navigate("/")
    }
  function approveReq(){
    navigate("InductionReponses")
  }
  function interviewCalender(){
    navigate("interviewCalender")
  }
  function Profile(){
    navigate(`/${user.name}/${user.role}/ProfileDetails`)
  }
  function AssinTasks(){
    navigate("assignTask")
  }



  return (
    <>
      <Backdrop 
        open={open} 
        sx={{ 
          zIndex: 10, 
          color: '#fff', 
          backgroundColor: 'rgba(0, 0, 0, 0.5)' // Adjust backdrop color and opacity
        }}
      />
      <SpeedDial
        ariaLabel="User SpeedDial"
        onClose={() => setOpen(false)}
        onOpen={() => setOpen(true)}
        sx={{ 
          position: 'fixed', 
          top: '1vmax', 
          right: '3vmax', 
          zIndex: 11,
        }}
        direction="down"
        open={open}
        icon={
          <img 
            src={image} 
            alt="User Avatar" 
            style={{ width: '100%', height: '100%', borderRadius: '50%' }} 
          />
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
    </>
  );
}
