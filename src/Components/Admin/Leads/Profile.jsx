import React, { useEffect, useState } from "react";
import { Modal, Input, DatePicker, Button } from "antd";
import Sidebar from "./Sidebar";
import { useDispatch, useSelector } from "react-redux";
import ProfileHeader from "../../Reuseable Components/UserProfileHeader";
import { message } from "antd";
import EventList from "../../Reuseable Components/EventsList";
import { clearError } from "../../../Actions/userActions";
import { getAllSocietyEvents, getuserRegisteredEvent, RegisterEvent } from "../../../Actions/EventAction";
import TaskList from "../../Reuseable Components/TaskList";
import ReusableProfile from "../../ReusableProfile/ReusableProfile";
import UserOptions from "./SpeedDial";
import { GetMembersOfTeam } from "../../../Actions/TeamActions";
import { getUserSocieties } from "../../../Actions/societyactions";
import { getSelectedSociety, setAvailableTeamId } from "../../../Utils/societyStorage";
import ReusableSidebar from "../../Reuseable Components/ReusableSidebar";
import { leadSidebarItems } from "../../../Constants/UserConstants";
import { GetUserTasks } from "../../../Actions/TaskActions";
import { CheckCircleOutlined, CreditCardOutlined } from "@material-ui/icons";
import { BankOutlined, CalendarOutlined, DollarOutlined, ExclamationCircleOutlined, IdcardOutlined, InfoCircleOutlined, SafetyCertificateOutlined } from "@ant-design/icons";

const AdminProfile = () => {
  const [selectedTask, setSelectedTask] = useState(null);
    // Modal state for paid event registration
  const [showPaidModal, setShowPaidModal] = useState(false);
  const [selectedPaidEvent, setSelectedPaidEvent] = useState(null);
  const [transactionId, setTransactionId] = useState("");
  const [paymentDate, setPaymentDate] = useState(null);
  const dispatch = useDispatch();
  const { error, loading, societies } = useSelector((state) => state.GetSocieties);
  const { user, error: userError } = useSelector((state) => state.User);
  const { events, error: eventsError } = useSelector((state) => state.getuserEvents);
  const { members, leadTeamId, loading: membersLoading, error: teamMembersError } = useSelector((state) => state.getTeamMembers);
  const { events: UserRegisteredEvents, error: registeredEventsError } = useSelector((state) => state.GetuserREgisterEvents);
  const { userTasks, error: userTasksError } = useSelector((state) => state.GetUserTask);
  // Error handling for all error slices
  useEffect(() => {
    if (userError) {
      const errorMessage = typeof userError === "string" ? userError : userError.message || "Something went wrong (user)";
      message.error(errorMessage);
    }
  }, [userError]);

  useEffect(() => {
    if (eventsError) {
      const errorMessage = typeof eventsError === "string" ? eventsError : eventsError.message || "Something went wrong (events)";
      message.error(errorMessage);
    }
  }, [eventsError]);

  useEffect(() => {
    if (teamMembersError) {
      const errorMessage = typeof teamMembersError === "string" ? teamMembersError : teamMembersError.message || "Something went wrong (team members)";
      message.error(errorMessage);
    }
  }, [teamMembersError]);

  useEffect(() => {
    if (registeredEventsError) {
      const errorMessage = typeof registeredEventsError === "string" ? registeredEventsError : registeredEventsError.message || "Something went wrong (registered events)";
      message.error(errorMessage);
    }
  }, [registeredEventsError]);

  useEffect(() => {
    if (userTasksError) {
      const errorMessage = typeof userTasksError === "string" ? userTasksError : userTasksError.message || "Something went wrong (user tasks)";
      message.error(errorMessage);
    }
  }, [userTasksError]);

  setAvailableTeamId(leadTeamId|| null);
  const SocietyId=getSelectedSociety()

  useEffect(() => {
    if(user?._id){
      dispatch(getUserSocieties(user?._id)); 
      dispatch(GetUserTasks(user._id))
    }
  }, [dispatch,user?._id]);


  useEffect(() => {
  if (error) {
    message["error"](error);
    dispatch(clearError());
  }

  if (SocietyId) {
    dispatch(GetMembersOfTeam(SocietyId));
    dispatch(getAllSocietyEvents(SocietyId));
  }
}, [dispatch,user, error]);





  const handleRegisterEvent = async (event) => {
    if (event.paid) {
      setSelectedPaidEvent(event);
      setShowPaidModal(true);
    } else {
      try {
        const result = await dispatch(RegisterEvent(event._id));
        if (result?.success) {
          message.success(result.message || "Successfully registered for the event!");
          dispatch(getAllSocietyEvents(SocietyId));
        } else {
          message.error(result?.message || "Failed to register for the event.");
        }
      } catch (err) {
        console.error("Error in handleRegisterEvent:", err);
        message.error("An error occurred while registering for the event.");
      }
    }
  };

  const handlePaidRegister = async () => {
    if (!transactionId || !paymentDate) {
      message.error("Please provide both transaction ID and payment date.");
      return;
    }
    try {
      // Pass transactionId and paymentDate as part of registration payload if needed
      const result = await dispatch(RegisterEvent(selectedPaidEvent._id, {
        transactionId,
        paymentDate: paymentDate.format ? paymentDate.format("YYYY-MM-DD") : paymentDate,
      }));
      if (result?.success) {
        message.success(result.message || "Successfully registered for the event!");
        dispatch(getAllSocietyEvents(SocietyId));
        setShowPaidModal(false);
        setTransactionId("");
        setPaymentDate(null);
        setSelectedPaidEvent(null);
      } else {
        message.error(result?.message || "Failed to register for the event.");
      }
    } catch (err) {
      console.error("Error in handlePaidRegister:", err);
      message.error("An error occurred while registering for the event.");
    }
  };

  const TopBar = () => (
    <ProfileHeader
      name={user?.name}
      university={user?.university}
      imageSrc={user?.avatar.url}
    />
  );

  const MiddleComp = () => (
    <>
      <div className="w-full mb-6">
        <div className="flex flex-col md:flex-row justify-between gap-4 sm:gap-6">
          <TaskList title="TO DO" tasks={userTasks} onTaskClick={setSelectedTask} />
        </div>
      </div>
      <div className="w-full mb-6 sm:bg-gray-100">
        <div className="w-full p-2 sm:p-4 bg-gray-00 rounded-lg shadow-md">
          <h3 className="text-lg sm:text-base font-medium mb-2 sm:mb-4 text-gray-400">
            Team Members
          </h3>
          <ul className="grid grid-cols-1 gap-4">
            {membersLoading ? (
              <p className="text-center text-gray-500 col-span-full">Loading members...</p>
            ) : members?.length > 0 ? (
              members.map((member, idx) => (
                <li
                  key={member._id || idx}
                  className="border bg-white rounded-lg p-4 flex items-center gap-4 hover:scale-105 transition-transform duration-300 hover:bg-gray-300 hover:shadow-lg"
                >
                  <div className="flex-1 min-w-0">
                    <div className="font-semibold text-gray-800 text-base truncate">{member.user.name}</div>
                    <div className="text-xs text-gray-500 truncate">{member.user.email}</div>
                  </div>
                  <span className="text-xs text-blue-600 font-medium capitalize bg-blue-50 px-3 py-1 rounded-full border border-blue-200">
                    {member.role || 'Member'}
                  </span>
                </li>
              ))
            ) : (
              <div className="bg-gray-50 rounded-xl p-8 text-center border-2 border-dashed border-gray-200 col-span-full">
                <div className="mx-auto w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center mb-4">
                  <span className="material-icons text-blue-500 text-2xl">group_work</span>
                </div>
                <h4 className="text-lg font-medium text-gray-800 mb-2">
                  No Members Found
                </h4>
                <p className="text-gray-600 mb-6 max-w-md mx-auto">
                  No members found for your team. Invite others to join and collaborate!
                </p>
              </div>
            )}
          </ul>
        </div>
      </div>
    </>
  );

  const BottomComp = () => {
    const now = new Date();

    const upcomingEvents = events?.filter((event) => {
      const eventDate = new Date(event.dateOfEvent || event.date);
      return eventDate >= now;
    });

    const pastEvents = events?.filter((event) => {
      const eventDate = new Date(event.dateOfEvent || event.date);
      return eventDate < now;
    });

    return (
      <div>
        {/* Upcoming Events Section */}
        <div className="w-full bg-gray-100 rounded-lg p-4 mb-6">
          <h4 className="text-lg font-medium mb-4 text-gray-400">Upcoming Events</h4>
          {upcomingEvents && upcomingEvents.length > 0 ? (
            <div>
              {upcomingEvents.map((event, index) => (
                <div
                  key={index}
                  className="mb-6 flex flex-col sm:flex-row sm:items-center sm:space-x-4"
                >
                  {/* Event Card */}
                  <div className="flex-grow">
                    <EventList
                      events={[event]}
                      societies={societies}
                    />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-500 bg-gray-200 border border-gray-300 rounded-lg p-4 text-center shadow-sm flex items-center justify-center space-x-2">
              <span className="material-icons text-gray-400">event_busy</span>
              <span>No upcoming events available.</span>
            </p>
          )}
        </div>

        {/* Past Events Section */}
        <div className="w-full bg-gray-100 rounded-lg p-4 mb-8">
          <h4 className="text-lg font-medium mb-4 text-gray-400">Past Events</h4>
          {pastEvents && pastEvents.length > 0 ? (
            <div>
              {pastEvents.map((event, index) => (
                <div
                  key={index}
                  className="mb-6 flex flex-col sm:flex-row sm:items-center sm:space-x-4"
                >
                  {/* Event Card */}
                  <div className="flex-grow">
                    <EventList
                      events={[event]}
                      societies={societies}
                    />
                  </div>

                  {/* Attendees Badge */}
                  <div className="mt-4 sm:mt-0 sm:ml-auto flex justify-start sm:justify-center">
                    <span className="text-green-700 px-3 py-1 text-sm font-semibold flex items-center space-x-2">
                      <span className="material-icons text-green-500">people</span>
                      <span>
                        {event.attendees.length} {" "}
                        {event.attendees.length === 1 ? "attendee" : "attendees"}
                      </span>
                    </span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-500 bg-gray-200 border border-gray-300 rounded-lg p-4 text-center shadow-sm flex items-center justify-center space-x-2">
              <span className="material-icons text-gray-400">event_busy</span>
              <span>No past events available.</span>
            </p>
          )}
        </div>
      </div>
    );
  };

  return (
    <>
      <div className="flex flex-col sm:flex-row bg-white min-h-screen">
        <UserOptions />
        <div className="w-full sm:w-64 sm:h-max">
          <ReusableSidebar
            items={leadSidebarItems}
            profilePath="/lead/profile"
            settingsPath="/settings"
          />
        </div>
        <div className="flex-1 p-4 sm:p-6">
          <ReusableProfile
            TopBar={TopBar}
            MiddleComp={MiddleComp}
            BottomComp={BottomComp}
          />
        </div>
      </div>
      {/* Paid Event Registration Modal */}
     <Modal
  title={
    <div className="flex items-center space-x-2">
      <CreditCardOutlined className="text-blue-600 text-lg" />
      <span className="text-lg font-semibold">Paid Event Registration</span>
    </div>
  }
  open={showPaidModal}
  onCancel={() => { setShowPaidModal(false); setSelectedPaidEvent(null); setTransactionId(''); setPaymentDate(null); }}
  onOk={handlePaidRegister}
  okText="Complete Registration"
  cancelText="Cancel"
  width={500}
  footer={[
    <Button 
      key="submit" 
      type="primary" 
      onClick={handlePaidRegister}
      disabled={!transactionId || !paymentDate}
      className="bg-blue-600 hover:bg-blue-700"
    >
      <CheckCircleOutlined className="mr-2" />
      Complete Registration
    </Button>,
  ]}
  className="paid-event-modal"
>
  {selectedPaidEvent && (
    <div className="space-y-6 py-2">
      {/* Event Information */}
      <div className="bg-blue-50 p-4 rounded-lg border border-blue-100">
        <h3 className="font-semibold text-blue-800 mb-2 flex items-center">
          <InfoCircleOutlined className="mr-2" />
          Event Information
        </h3>
        <p className="text-gray-700 mb-1"><strong>Event:</strong> {selectedPaidEvent.name}</p>
       
      </div>

      {/* Payment Details */}
      {selectedPaidEvent.paymentDetails && typeof selectedPaidEvent.paymentDetails.amount !== 'undefined' && (
        <div className="bg-green-50 p-4 rounded-lg border border-green-100">
          <h3 className="font-semibold text-green-800 mb-3 flex items-center">
            <DollarOutlined className="mr-2" />
            Payment Details
          </h3>
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-white p-3 rounded-md shadow-sm">
              <p className="text-sm text-gray-600 mb-1">Ticket Price</p>
              <p className="text-xl font-bold text-green-700">Rs. {selectedPaidEvent.paymentDetails.amount}</p>
            </div>
            {selectedPaidEvent.paymentDetails.currency && (
              <div className="bg-white p-3 rounded-md shadow-sm">
                <p className="text-sm text-gray-600 mb-1">Currency</p>
                <p className="font-medium text-gray-800">{selectedPaidEvent.paymentDetails.currency}</p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Bank Details */}
      {selectedPaidEvent.bankDetails && (
        <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
          <h3 className="font-semibold text-gray-800 mb-3 flex items-center">
            <BankOutlined className="mr-2" />
            Bank Transfer Details
          </h3>
          <div className="space-y-2">
            <div className="flex justify-between items-center p-2 bg-white rounded-md">
              <span className="text-sm text-gray-600">Bank Name</span>
              <span className="font-medium">{selectedPaidEvent.bankDetails.bankName}</span>
            </div>
            <div className="flex justify-between items-center p-2 bg-white rounded-md">
              <span className="text-sm text-gray-600">Account Number</span>
              <span className="font-mono font-medium">{selectedPaidEvent.bankDetails.accountNumber}</span>
            </div>
            <div className="flex justify-between items-center p-2 bg-white rounded-md">
              <span className="text-sm text-gray-600">Account Holder</span>
              <span className="font-medium">{selectedPaidEvent.bankDetails.accountHolderName}</span>
            </div>
          </div>
          <p className="text-xs text-gray-500 mt-3 flex items-center">
            <ExclamationCircleOutlined className="mr-1" />
            Please include your name in the transaction reference
          </p>
        </div>
      )}

      {/* Payment Proof Form */}
      <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm">
        <h3 className="font-semibold text-gray-800 mb-4 flex items-center">
          <SafetyCertificateOutlined className="mr-2" />
          Payment Verification
        </h3>
        
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center">
            <IdcardOutlined className="mr-2 text-blue-500" />
            Transaction ID
          </label>
          <Input
            placeholder="Enter your bank transaction ID"
            value={transactionId}
            onChange={e => setTransactionId(e.target.value)}
            size="large"
            prefix={<CreditCardOutlined className="text-gray-400" />}
            className="w-full"
          />
          <p className="text-xs text-gray-500 mt-1">Found in your bank statement or payment confirmation</p>
        </div>
        
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center">
            <CalendarOutlined className="mr-2 text-blue-500" />
            Payment Date
          </label>
          <DatePicker
            style={{ width: "100%" }}
            value={paymentDate}
            onChange={date => setPaymentDate(date)}
            format="YYYY-MM-DD"
            size="large"
            className="w-full"
            placeholder="Select payment date"
          />
        </div>
      </div>

      {/* Important Notes */}
      <div className="bg-yellow-50 p-4 rounded-lg border border-yellow-200">
        <h4 className="font-semibold text-yellow-800 mb-2 flex items-center">
          <ExclamationCircleOutlined className="mr-2" />
          Important Notes
        </h4>
        <ul className="text-sm text-yellow-700 space-y-1">
          <li>• Registration will be confirmed after payment verification</li>
          <li>• Keep your transaction receipt for reference</li>
          <li>• Verification may take up to 24 hours</li>
        </ul>
      </div>
    </div>
  )}
</Modal>
    </>
  );
};

export default AdminProfile;