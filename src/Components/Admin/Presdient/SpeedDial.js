import * as React from 'react';
import SpeedDial from '@mui/material/SpeedDial';
import SpeedDialAction from '@mui/material/SpeedDialAction';
import { ListAltRounded, Person2Rounded, ShoppingCart, ExitToAppRounded, CreateRounded, CreateOutlined, TheaterComedySharp, Task } from '@mui/icons-material';
import { Backdrop } from '@mui/material';
import image from "../../../Assets/Images/ProfilePic.jpg";
import { useNavigate } from 'react-router-dom';
import { Announcement, AssignmentIndOutlined, Create, CreateNewFolder, EventAvailable } from '@material-ui/icons';
import { ProfileFilled, TeamOutlined } from '@ant-design/icons';
import { useDispatch, useSelector } from 'react-redux';

import {getSocietyMembers } from '../../../Actions/societyactions';
import { getSelectedSociety } from '../../../Utils/societyStorage';
import { GetAllSocietyTeams } from '../../../Actions/TeamActions';
import { LogoutUser } from '../../../Actions/userActions';
import { message } from 'antd';

export default function UserOptions() {
  const dispatch=useDispatch();
  const [open, setOpen] = React.useState(false);
  const navigate=useNavigate();

  const {user}=useSelector((state)=>state.User)
  const {members}=useSelector((state)=>state.GetSocietyMembers)
  const {totalteams:teams}=useSelector((state)=> state.CreateTeams)

  const leads = members.filter(member => member.role === 'lead');
   const SocietyId = getSelectedSociety();

React.useEffect(() => {

  if (SocietyId) {
    dispatch(getSocietyMembers(SocietyId));
    dispatch(GetAllSocietyTeams(SocietyId))
  }
}, [dispatch, SocietyId]);

    React.useEffect(() => {
    window.dispatchEvent(new CustomEvent('speeddial-toggle', { detail: open ? 'open' : 'close' }));
  }, [open]);
  
  const options = [
    { icon: <Create />, name: 'Create Leads',func: CreateLeads},
    { icon: <TeamOutlined/>, name: 'Create Teams',func: CreateTeams},
    ...(SocietyId && leads?.length <= teams?.length
      ? [{ icon: <TeamOutlined />, name: 'Approve Request', func: approveReq }]
      : []
    ),
    { icon: <AssignmentIndOutlined />, name: 'Assign Tasks',func: AssignTasks},
    { icon: <EventAvailable />, name: 'Create Events',func: CreateEvent},
    { icon: <Announcement />, name: 'Create Induction Form',func: CreateInductionForm },
    { icon: <ProfileFilled />, name: 'Profile',func: Profile },
    { icon: <ExitToAppRounded />, name: 'Logout', func: logout },
  ];
  
  function logout(){
    
     dispatch(LogoutUser())
     message.success("Logout Successfully")
     navigate("/")
  }
  function CreateLeads(){
    navigate("/president/leads")
  }
  function approveReq(){
    navigate("/president/induction-responses")
  }
  function Profile(){
  navigate(`/profile-details`)
  }
  function CreateEvent(){
    navigate("/president/events")
  }
  function CreateInductionForm(){
    navigate("/president/induction-form")
  }
  function CreateTeams(){
    navigate("/president/teams")
  }
  function AssignTasks(){
    navigate("/president/assign-task")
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
