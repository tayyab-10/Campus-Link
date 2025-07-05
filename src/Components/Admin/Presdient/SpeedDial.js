import * as React from 'react';
import SpeedDial from '@mui/material/SpeedDial';
import SpeedDialAction from '@mui/material/SpeedDialAction';
import { ListAltRounded, Person2Rounded, ShoppingCart, ExitToAppRounded, CreateRounded, CreateOutlined, TheaterComedySharp } from '@mui/icons-material';
import { Backdrop } from '@mui/material';
import image from "../../../Assets/Images/ProfilePic.jpg";
import { useNavigate } from 'react-router-dom';
import { Announcement, Create, CreateNewFolder, EventAvailable } from '@material-ui/icons';
import { ProfileFilled, TeamOutlined } from '@ant-design/icons';
import { useDispatch, useSelector } from 'react-redux';
import { message } from 'antd';
import { getSocieties, getSocietyMembers, getUserSocieties } from '../../../Actions/societyactions';
import { clearError } from '../../../Actions/formActions';

export default function UserOptions() {
  const dispatch=useDispatch();
  const [open, setOpen] = React.useState(false);
  const navigate=useNavigate();

  const {user}=useSelector((state)=>state.User)
  const {members}=useSelector((state)=>state.GetSocietyMembers)
  const { error,societies = []} = useSelector((state) => state.GetSocieties);

  const hasLead = members.some(member => member.role === 'lead');
  const adminSociety = societies.find(m => m.role === "admin");

  React.useEffect(() => {
  if (!societies.length) {
    dispatch(getUserSocieties(user?._id));
  }
  if (error) {
    message.error(error);
    dispatch(clearError());
  }
}, [dispatch, error]);

React.useEffect(() => {

  if (adminSociety?.societyId) {
    dispatch(getSocietyMembers(adminSociety.societyId));
  }
}, [dispatch, societies]);

  
  
  const options = [
    { icon: <Create />, name: 'Create Leads',func: CreateLeads},
    { icon: <TeamOutlined/>, name: 'Create Teams',func: CreateTeams},
    ...(adminSociety && !hasLead
      ? [{ icon: <TeamOutlined />, name: 'Approve Request', func: approveReq }]
      : []
    ),
    { icon: <EventAvailable />, name: 'Create Events',func: CreateEvent},
    { icon: <Announcement />, name: 'Create Induction Form',func: CreateInductionForm },
    { icon: <ProfileFilled />, name: 'Profile',func: Profile },
    { icon: <ExitToAppRounded />, name: 'Logout', func: logout },
  ];
  
  function logout(){
     navigate("/")
  }
  function CreateLeads(){
    navigate("createLeads")
  }
  function approveReq(){
    navigate("InductionReponses")
  }
  function Profile(){
    navigate(`/${user.name}/admin/AdminProfile`)
  }
  function CreateEvent(){
    navigate("createEvent")
  }
  function CreateInductionForm(){
    navigate("createInductionForm")
  }
  function CreateTeams(){
    navigate("createTeams")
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
