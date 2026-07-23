// import React, { useState } from 'react';
// import {
//   Box,
//   Paper,
//   Typography,
//   TextField,
//   Button,
//   Chip,
//   Avatar,
//   IconButton,
//   Dialog,
//   DialogTitle,
//   DialogContent,
//   DialogActions,
//   Table,
//   TableBody,
//   TableCell,
//   TableContainer,
//   TableHead,
//   TableRow,
//   Alert,
//   Snackbar,
//   CircularProgress,
//   Card,
//   CardContent,
//   Grid,
//   MenuItem,
//   Select,
//   FormControl,
//   InputLabel,
//   Divider,
// } from '@mui/material';
// import {
//   Add,
//   Delete,
//   Edit,
// //   PersonAdd,
//   Group,
//   Email,
//   Badge,
//   CheckCircle,
//   Cancel,
// } from '@mui/icons-material';
// import { useDispatch, useSelector } from 'react-redux';
// import { addBulkMembers, updateMemberRole, removeMember } from '../../Actions/societyactions';
// import { getSelectedSociety } from '../../Utils/societyStorage';

// const MemberManagement = () => {
//   const dispatch = useDispatch();
//   const { user } = useSelector((state) => state.User);
//   const { members, loading } = useSelector((state) => state.GetSocietyMembers);
//   const SocietyId = getSelectedSociety();

//   const [openDialog, setOpenDialog] = useState(false);
//   const [emails, setEmails] = useState('');
//   const [role, setRole] = useState('member');
//   const [newMembers, setNewMembers] = useState([]);
//   const [editingMember, setEditingMember] = useState(null);
//   const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });

//   const roles = [
//     { value: 'member', label: 'Member', color: 'default' },
//     { value: 'lead', label: 'Team Lead', color: 'primary' },
//     { value: 'vice-president', label: 'Vice President', color: 'secondary' },
//   ];

//   const handleAddMembers = () => {
//     const emailList = emails
//       .split(/[\n,;]/)
//       .map(email => email.trim())
//       .filter(email => email && isValidEmail(email));

//     if (emailList.length === 0) {
//       setSnackbar({
//         open: true,
//         message: 'Please enter valid email addresses',
//         severity: 'error'
//       });
//       return;
//     }

//     const membersToAdd = emailList.map(email => ({
//       email,
//       role,
//       status: 'pending'
//     }));

//     setNewMembers([...newMembers, ...membersToAdd]);
//     setEmails('');
//     setSnackbar({
//       open: true,
//       message: `${emailList.length} members added successfully`,
//       severity: 'success'
//     });
//   };

//   const handleSubmit = async () => {
//     if (newMembers.length === 0) {
//       setSnackbar({
//         open: true,
//         message: 'No members to add',
//         severity: 'warning'
//       });
//       return;
//     }

//     try {
//       await dispatch(addBulkMembers(SocietyId, newMembers));
//       setSnackbar({
//         open: true,
//         message: `${newMembers.length} members invited successfully!`,
//         severity: 'success'
//       });
//       setNewMembers([]);
//       setOpenDialog(false);
//     } catch (error) {
//       setSnackbar({
//         open: true,
//         message: 'Failed to add members. Please try again.',
//         severity: 'error'
//       });
//     }
//   };

//   const handleRoleUpdate = async (memberId, newRole) => {
//     try {
//       await dispatch(updateMemberRole(SocietyId, memberId, newRole));
//       setSnackbar({
//         open: true,
//         message: 'Role updated successfully!',
//         severity: 'success'
//       });
//       setEditingMember(null);
//     } catch (error) {
//       setSnackbar({
//         open: true,
//         message: 'Failed to update role',
//         severity: 'error'
//       });
//     }
//   };

//   const handleRemoveMember = async (memberId) => {
//     try {
//       await dispatch(removeMember(SocietyId, memberId));
//       setSnackbar({
//         open: true,
//         message: 'Member removed successfully',
//         severity: 'success'
//       });
//     } catch (error) {
//       setSnackbar({
//         open: true,
//         message: 'Failed to remove member',
//         severity: 'error'
//       });
//     }
//   };

//   const isValidEmail = (email) => {
//     const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
//     return emailRegex.test(email);
//   };

//   const getRoleColor = (role) => {
//     const roleObj = roles.find(r => r.value === role);
//     return roleObj ? roleObj.color : 'default';
//   };

//   const getStatusChip = (status) => {
//     const statusConfig = {
//       pending: { label: 'Pending', color: 'warning' },
//       active: { label: 'Active', color: 'success' },
//       declined: { label: 'Declined', color: 'error' }
//     };
//     const config = statusConfig[status] || statusConfig.pending;
//     return <Chip label={config.label} color={config.color} size="small" />;
//   };

//   return (
//     <Box sx={{ p: 3 }}>
//       {/* Header */}
//       <Card sx={{ mb: 3, background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
//         <CardContent sx={{ color: 'white', textAlign: 'center', py: 4 }}>
//           <Group sx={{ fontSize: 48, mb: 2 }} />
//           <Typography variant="h4" gutterBottom>
//             Member Management
//           </Typography>
//           <Typography variant="h6">
//             Manage {members?.length || 0} society members
//           </Typography>
//         </CardContent>
//       </Card>

//       {/* Quick Stats */}
//       <Grid container spacing={3} sx={{ mb: 4 }}>
//         <Grid item xs={12} sm={4}>
//           <Card>
//             <CardContent sx={{ textAlign: 'center' }}>
//               <Group color="primary" sx={{ fontSize: 40, mb: 1 }} />
//               <Typography variant="h4" color="primary">
//                 {members?.length || 0}
//               </Typography>
//               <Typography color="textSecondary">Total Members</Typography>
//             </CardContent>
//           </Card>
//         </Grid>
//         <Grid item xs={12} sm={4}>
//           <Card>
//             <CardContent sx={{ textAlign: 'center' }}>
//               <Badge color="secondary" sx={{ fontSize: 40, mb: 1 }} />
//               <Typography variant="h4" color="secondary">
//                 {members?.filter(m => m.role === 'lead').length || 0}
//               </Typography>
//               <Typography color="textSecondary">Team Leads</Typography>
//             </CardContent>
//           </Card>
//         </Grid>
//         <Grid item xs={12} sm={4}>
//           <Card>
//             <CardContent sx={{ textAlign: 'center' }}>
//               <CheckCircle color="success" sx={{ fontSize: 40, mb: 1 }} />
//               <Typography variant="h4" color="success.main">
//                 {members?.filter(m => m.status === 'active').length || 0}
//               </Typography>
//               <Typography color="textSecondary">Active Members</Typography>
//             </CardContent>
//           </Card>
//         </Grid>
//       </Grid>

//       {/* Action Bar */}
//       <Paper sx={{ p: 3, mb: 3 }}>
//         <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
//           <Typography variant="h6">
//             Society Members
//           </Typography>
//           <Button
//             variant="contained"
//             startIcon={<PersonAdd />}
//             onClick={() => setOpenDialog(true)}
//             sx={{
//               background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
//               '&:hover': {
//                 background: 'linear-gradient(135deg, #5a6fd8 0%, #6a4190 100%)'
//               }
//             }}
//           >
//             Add Members
//           </Button>
//         </Box>
//       </Paper>

//       {/* Members Table */}
//       <TableContainer component={Paper}>
//         <Table>
//           <TableHead>
//             <TableRow sx={{ backgroundColor: '#f5f5f5' }}>
//               <TableCell>Member</TableCell>
//               <TableCell>Email</TableCell>
//               <TableCell>Role</TableCell>
//               <TableCell>Status</TableCell>
//               <TableCell>Joined Date</TableCell>
//               <TableCell align="center">Actions</TableCell>
//             </TableRow>
//           </TableHead>
//           <TableBody>
//             {members?.map((member) => (
//               <TableRow key={member._id} hover>
//                 <TableCell>
//                   <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
//                     <Avatar src={member.avatar?.url} alt={member.name}>
//                       {member.name?.charAt(0)}
//                     </Avatar>
//                     <Typography variant="body2" fontWeight="medium">
//                       {member.name || 'Pending User'}
//                     </Typography>
//                   </Box>
//                 </TableCell>
//                 <TableCell>{member.email}</TableCell>
//                 <TableCell>
//                   {editingMember === member._id ? (
//                     <FormControl size="small" sx={{ minWidth: 120 }}>
//                       <Select
//                         value={member.role}
//                         onChange={(e) => handleRoleUpdate(member._id, e.target.value)}
//                       >
//                         {roles.map((roleOption) => (
//                           <MenuItem key={roleOption.value} value={roleOption.value}>
//                             {roleOption.label}
//                           </MenuItem>
//                         ))}
//                       </Select>
//                     </FormControl>
//                   ) : (
//                     <Chip
//                       label={roles.find(r => r.value === member.role)?.label || member.role}
//                       color={getRoleColor(member.role)}
//                       size="small"
//                     />
//                   )}
//                 </TableCell>
//                 <TableCell>{getStatusChip(member.status)}</TableCell>
//                 <TableCell>
//                   {member.joinedAt ? new Date(member.joinedAt).toLocaleDateString() : 'Pending'}
//                 </TableCell>
//                 <TableCell align="center">
//                   <Box sx={{ display: 'flex', gap: 1, justifyContent: 'center' }}>
//                     <IconButton
//                       size="small"
//                       onClick={() => setEditingMember(editingMember === member._id ? null : member._id)}
//                       color="primary"
//                     >
//                       <Edit />
//                     </IconButton>
//                     <IconButton
//                       size="small"
//                       onClick={() => handleRemoveMember(member._id)}
//                       color="error"
//                       disabled={member.role === 'president'}
//                     >
//                       <Delete />
//                     </IconButton>
//                   </Box>
//                 </TableCell>
//               </TableRow>
//             ))}
//           </TableBody>
//         </Table>
//       </TableContainer>

//       {/* Add Members Dialog */}
//       <Dialog open={openDialog} onClose={() => setOpenDialog(false)} maxWidth="md" fullWidth>
//         <DialogTitle>
//           <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
//             <PersonAdd color="primary" />
//             <Typography variant="h6">Add New Members</Typography>
//           </Box>
//         </DialogTitle>
//         <DialogContent>
//           <Typography variant="body2" color="textSecondary" sx={{ mb: 2 }}>
//             Add multiple members at once by entering their email addresses (separated by commas, semicolons, or new lines)
//           </Typography>

//           <TextField
//             multiline
//             rows={4}
//             fullWidth
//             variant="outlined"
//             label="Email Addresses"
//             value={emails}
//             onChange={(e) => setEmails(e.target.value)}
//             placeholder="john@example.com, jane@example.com, mike@example.com"
//             helperText={`${emails.split(/[\n,;]/).filter(e => e.trim()).length} emails detected`}
//             sx={{ mb: 3 }}
//           />

//           <FormControl fullWidth sx={{ mb: 3 }}>
//             <InputLabel>Default Role</InputLabel>
//             <Select
//               value={role}
//               label="Default Role"
//               onChange={(e) => setRole(e.target.value)}
//             >
//               {roles.map((roleOption) => (
//                 <MenuItem key={roleOption.value} value={roleOption.value}>
//                   {roleOption.label}
//                 </MenuItem>
//               ))}
//             </Select>
//           </FormControl>

//           {newMembers.length > 0 && (
//             <>
//               <Divider sx={{ my: 2 }} />
//               <Typography variant="subtitle1" gutterBottom>
//                 Members to be added ({newMembers.length})
//               </Typography>
//               <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 2 }}>
//                 {newMembers.map((member, index) => (
//                   <Chip
//                     key={index}
//                     label={`${member.email} (${roles.find(r => r.value === member.role)?.label})`}
//                     onDelete={() => setNewMembers(newMembers.filter((_, i) => i !== index))}
//                     color="primary"
//                     variant="outlined"
//                   />
//                 ))}
//               </Box>
//             </>
//           )}
//         </DialogContent>
//         <DialogActions sx={{ p: 3 }}>
//           <Button onClick={() => setOpenDialog(false)}>Cancel</Button>
//           <Button
//             variant="contained"
//             onClick={handleSubmit}
//             disabled={loading || newMembers.length === 0}
//             startIcon={loading ? <CircularProgress size={20} /> : <CheckCircle />}
//             sx={{
//               background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
//               '&:hover': {
//                 background: 'linear-gradient(135deg, #5a6fd8 0%, #6a4190 100%)'
//               }
//             }}
//           >
//             {loading ? 'Adding Members...' : `Add ${newMembers.length} Members`}
//           </Button>
//         </DialogActions>
//       </Dialog>

//       {/* Snackbar for notifications */}
//       <Snackbar
//         open={snackbar.open}
//         autoHideDuration={4000}
//         onClose={() => setSnackbar({ ...snackbar, open: false })}
//         anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
//       >
//         <Alert severity={snackbar.severity} onClose={() => setSnackbar({ ...snackbar, open: false })}>
//           {snackbar.message}
//         </Alert>
//       </Snackbar>
//     </Box>
//   );
// };

// export default MemberManagement;