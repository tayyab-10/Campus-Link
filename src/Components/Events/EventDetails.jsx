import React, { useEffect, useState } from "react";
import { Modal, Input, DatePicker, Button, Tag, Table } from "antd";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import { deleteEvent, getAllSocietyEvents, getEventbyId, RegisterEvent, updateEvent } from "../../Actions/EventAction";
import Loader from "../Loader/Loader";
import { Edit, Delete, People, SearchOutlined } from "@material-ui/icons";
import { format } from "date-fns";
import { message } from "antd";
import { CheckCircleOutlined, CreditCardOutlined } from "@material-ui/icons";
import { BankOutlined, CalendarOutlined, DollarOutlined, ExclamationCircleOutlined, EyeInvisibleOutlined, EyeOutlined, FilePdfOutlined, IdcardOutlined, InfoCircleOutlined, SafetyCertificateOutlined, UserOutlined } from "@ant-design/icons";
import { getSelectedSociety } from "../../Utils/societyStorage";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import { getsocietyById, getsocietyBySocietyId, getUserSocieties } from "../../Actions/societyactions";


// Enhanced Attendees Section Component
const EnhancedAttendeesSection = ({ attendees, event, isPaid }) => {
  const [searchText, setSearchText] = useState("");
  const [filteredAttendees, setFilteredAttendees] = useState(attendees || []);
  const [exportLoading, setExportLoading] = useState(false);

  useEffect(() => {
    if (attendees) {
      setFilteredAttendees(attendees);
    }
  }, [attendees]);

  const handleSearch = (value) => {
    setSearchText(value);
    if (!value.trim()) {
      setFilteredAttendees(attendees);
      return;
    }

    const filtered = attendees.filter(attendee => 
      attendee.name.toLowerCase().includes(value.toLowerCase()) ||
      attendee.email.toLowerCase().includes(value.toLowerCase()) ||
      (attendee.university && attendee.university.toLowerCase().includes(value.toLowerCase())) ||
      (attendee.transactionId && attendee.transactionId.toLowerCase().includes(value.toLowerCase()))
    );
    setFilteredAttendees(filtered);
  };

  const exportToPDF = () => {
    setExportLoading(true);
    
    try {
      const doc = new jsPDF();
      const currentDate = new Date().toLocaleDateString();
      
      // Add title
      doc.setFontSize(18);
      doc.text(`Attendees List - ${event.name}`, 14, 15);
      
      // Add event details
      doc.setFontSize(11);
      doc.setTextColor(100);
      doc.text(`Generated on: ${currentDate} | Total Attendees: ${attendees.length}`, 14, 22);
      
      if (isPaid) {
        const paidCount = attendees.filter(a => a.transactionId).length;
        doc.text(`Paid Registrations: ${paidCount}`, 14, 28);
      }
      
      // Prepare data for the table
      const tableData = filteredAttendees.map(attendee => [
        attendee.name,
        attendee.email,
        attendee.university || '-',
        formatRegistrationDate(attendee.registerationDate),
        attendee.status,
        attendee.transactionId || '-'
      ]);
      
      // Add table
      autoTable(doc, {
        head: [['Name', 'Email', 'University', 'Registration Date', 'Status', 'Transaction ID']],
        body: tableData,
        startY: 35,
        theme: 'grid',
        headStyles: {
          fillColor: [41, 128, 185],
          textColor: 255,
          fontStyle: 'bold'
        },
        alternateRowStyles: {
          fillColor: [240, 240, 240]
        }
      });
      
      // Save the PDF
      doc.save(`attendees-${event.name}-${currentDate}.pdf`);
      message.success("Attendees list exported successfully!");
    } catch (error) {
      console.error("Error exporting to PDF:", error);
      message.error("Failed to export attendees list.");
    } finally {
      setExportLoading(false);
    }
  };

  const formatRegistrationDate = (dateString) => {
    return format(new Date(dateString), "MMM dd, yyyy 'at' h:mm a");
  };

  const columns = [
    {
      title: 'Attendee',
      dataIndex: 'name',
      key: 'name',
      render: (text, record) => (
        <div className="flex items-center">
          <div className="flex-shrink-0 h-10 w-10">
            {record.picture ? (
              <img
                src={record.picture}
                alt={record.name}
                className="h-10 w-10 rounded-full object-cover"
              />
            ) : (
              <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center">
                <UserOutlined className="text-blue-600" />
              </div>
            )}
          </div>
          <div className="ml-4">
            <div className="text-sm font-medium text-gray-900">
              {record.name}
            </div>
            <div className="text-sm text-gray-500">
              {record.email}
            </div>
          </div>
        </div>
      ),
    },
    {
      title: 'University',
      dataIndex: 'university',
      key: 'university',
      responsive: ['md'],
      render: (text) => text || '-'
    },
    {
      title: 'Registered On',
      dataIndex: 'registerationDate',
      key: 'registerationDate',
      responsive: ['lg'],
      render: (date) => formatRegistrationDate(date)
    },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
      render: (status) => (
        <Tag color={
          status === 'registered' ? 'green' : 
          status === 'pending' ? 'gold' : 'blue'
        }>
          {status.toUpperCase()}
        </Tag>
      )
    },
    {
      title: 'Transaction ID',
      dataIndex: 'transactionId',
      key: 'transactionId',
      render: (id) => id ? (
        <span className="text-xs font-mono bg-gray-100 px-2 py-1 rounded">
          {id.slice(0, 8)}...
        </span>
      ) : '-'
    }
  ];

  if (!attendees || attendees.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow p-6 text-center">
        <div className="text-gray-400 mb-4">
          <People style={{ fontSize: '48px' }} />
        </div>
        <h3 className="text-lg font-medium text-gray-600 mb-2">No attendees yet</h3>
        <p className="text-gray-500">Be the first to register for this event!</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow overflow-hidden mt-8">
      <div className="p-4 bg-gradient-to-r from-blue-50 to-blue-100 border-b border-blue-200 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h3 className="text-lg font-semibold text-blue-800 flex items-center">
            <People className="mr-2" />
            Registered Attendees ({filteredAttendees.length} of {attendees.length})
          </h3>
          {isPaid && (
            <p className="text-sm text-blue-600 mt-1">
              Paid registrations: {attendees.filter(a => a.transactionId).length}
            </p>
          )}
        </div>
        
        <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto">
          <Input
            placeholder="Search attendees..."
            prefix={<SearchOutlined />}
            value={searchText}
            onChange={(e) => handleSearch(e.target.value)}
            className="w-full sm:w-56"
            allowClear
          />
          
          <Button 
            icon={<FilePdfOutlined />} 
            onClick={exportToPDF}
            loading={exportLoading}
            className="flex items-center justify-center"
          >
            Export PDF
          </Button>
        </div>
      </div>
      
      <div className="overflow-x-auto">
        <Table
          columns={columns} 
          dataSource={filteredAttendees} 
          pagination={{ 
            pageSize: 10, 
            showSizeChanger: true,
            showTotal: (total, range) => `${range[0]}-${range[1]} of ${total} attendees`
          }}
          rowKey={(record, index) => `${record.email}-${index}`}
          scroll={{ x: 800 }}
          className="custom-attendees-table"
        />
      </div>
    </div>
  );
};


const EventDetails = () => {
  const { eventId } = useParams();
  const dispatch = useDispatch();
  const { event, loading, error } = useSelector((state) => state.SocietyEvents);
  const { user } = useSelector((state) => state.User);
  const { societies, error: societiesError } = useSelector((state) => state.GetSocieties);
  const navigate = useNavigate();

    // Modal state for paid event registration
    const [showPaidModal, setShowPaidModal] = useState(false);
    const [selectedPaidEvent, setSelectedPaidEvent] = useState(null);
    const [transactionId, setTransactionId] = useState("");
    const [paymentDate, setPaymentDate] = useState(null);
     const [showAttendees, setShowAttendees] = useState(false);

     const SocietyId = getSelectedSociety();

     useEffect(() => {
        if (societiesError) {
          const errorMessage = typeof societiesError === "string" ? societiesError : societiesError.message || "Something went wrong (societies)";
          window.message?.error ? window.message.error(errorMessage) : alert(errorMessage);
        }
      }, [societiesError]);

  useEffect(() => {
    if (eventId) {
      dispatch(getEventbyId(eventId));
      dispatch(getUserSocieties(user?._id))
    }
  }, [dispatch, eventId]);

  // Inline edit state
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState(null);

  // Attendees section component
  const renderAttendeesSection = () => {
  if (!event.attendees || event.attendees.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow p-6 text-center">
        <div className="text-gray-400 mb-4">
          <People style={{ fontSize: '48px' }} />
        </div>
        <h3 className="text-lg font-medium text-gray-600 mb-2">No attendees yet</h3>
        <p className="text-gray-500">Be the first to register for this event!</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow overflow-hidden">
      <div className="p-4 bg-gradient-to-r from-blue-50 to-blue-100 border-b border-blue-200">
        <h3 className="text-lg font-semibold text-blue-800 flex items-center">
          <People className="mr-2" />
          Registered Attendees ({event.attendees.length})
        </h3>
      </div>
      
      <div className="max-h-96 overflow-y-auto">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Attendee
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider hidden md:table-cell">
                University
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider hidden lg:table-cell">
                Registered
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Status
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {event.attendees.map((attendee, index) => (
              <tr key={index} className="hover:bg-blue-50 transition-colors duration-150">
                <td className="px-4 py-3 whitespace-nowrap">
                  <div className="flex items-center">
                    <div className="flex-shrink-0 h-10 w-10">
                      {attendee.picture ? (
                        <img
                          src={attendee.picture}
                          alt={attendee.name}
                          className="h-10 w-10 rounded-full object-cover"
                        />
                      ) : (
                        <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center">
                          <UserOutlined className="text-blue-600" />
                        </div>
                      )}
                    </div>
                    <div className="ml-4">
                      <div className="text-sm font-medium text-gray-900">
                        {attendee.name}
                      </div>
                      <div className="text-sm text-gray-500">
                        {attendee.email}
                      </div>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-3 text-sm text-gray-500 hidden md:table-cell">
                  {attendee.university || '-'}
                </td>
                <td className="px-4 py-3 text-sm text-gray-500 hidden lg:table-cell">
                  {formatRegistrationDate(attendee.registerationDate)}
                </td>
                <td className="px-4 py-3 whitespace-nowrap">
                  <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                    attendee.status === 'registered' 
                      ? 'bg-green-100 text-green-800' 
                      : attendee.status === 'pending'
                      ? 'bg-yellow-100 text-yellow-800'
                      : 'bg-blue-100 text-blue-800'
                  }`}>
                    {attendee.status}
                  </span>
                  {attendee.transactionId && (
                    <div className="text-xs text-gray-500 mt-1 truncate max-w-xs">
                      Txn: {attendee.transactionId}
                    </div>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        
        {/* Mobile view for smaller screens */}
        <div className="md:hidden">
          {event.attendees.map((attendee, index) => (
            <div key={index} className="p-4 border-b border-gray-200">
              <div className="flex items-center mb-2">
                <div className="flex-shrink-0 h-8 w-8">
                  {attendee.picture ? (
                    <img
                      src={attendee.picture}
                      alt={attendee.name}
                      className="h-8 w-8 rounded-full object-cover"
                    />
                  ) : (
                    <div className="h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center">
                      <UserOutlined className="text-blue-600 text-sm" />
                    </div>
                  )}
                </div>
                <div className="ml-3">
                  <div className="text-sm font-medium text-gray-900">
                    {attendee.name}
                  </div>
                  <div className="text-xs text-gray-500">
                    {attendee.email}
                  </div>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-2 text-xs text-gray-600">
                {attendee.university && (
                  <div>
                    <span className="font-medium">University:</span> {attendee.university}
                  </div>
                )}
                <div>
                  <span className="font-medium">Registered:</span> {formatRegistrationDate(attendee.registerationDate).split(' at ')[0]}
                </div>
              </div>
              
              <div className="mt-2 flex items-center justify-between">
                <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                  attendee.status === 'registered' 
                    ? 'bg-green-100 text-green-800' 
                    : attendee.status === 'pending'
                    ? 'bg-yellow-100 text-yellow-800'
                    : 'bg-blue-100 text-blue-800'
                }`}>
                  {attendee.status}
                </span>
                {attendee.transactionId && (
                  <span className="text-xs text-gray-500 truncate max-w-[120px]">
                    Txn: {attendee.transactionId.slice(0, 8)}...
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
      
      {/* Summary footer */}
      <div className="bg-gray-50 px-4 py-3 border-t border-gray-200">
        <div className="flex items-center justify-between text-sm text-gray-600">
          <span>Total attendees: {event.attendees.length}</span>
          {event.paid && (
            <span>
              Paid registrations: {event.attendees.filter(a => a.transactionId).length}
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

  // Start editing: copy event data
  const handleEdit = () => {
    setEditData({
      name: event.name || "",
      eventType: event.eventType || "",
      date: event.date || event.dateOfEvent || "",
      time: event.time || "",
      location: event.location || "",
      description: event.description || "",
      speakers: event.speakers
        ? event.speakers.map(s =>
            typeof s === "object"
              ? {
                  name: s.name || "",
                  email: s.email || "",
                  company: s.company || "",
                  designation: s.designation || "",
                  picture: s.picture || "",
                  pictureFile: null
                }
              : { name: s || "", email: "", company: "", designation: "", picture: "", pictureFile: null }
          )
        : [],
      guests: event.guests
        ? event.guests.map(g =>
            typeof g === "object"
              ? {
                  name: g.name || "",
                  email: g.email || "",
                  company: g.company || "",
                  designation: g.designation || "",
                  picture: g.picture || "",
                  pictureFile: null
                }
              : { name: g || "", email: "", company: "", designation: "", picture: "", pictureFile: null }
          )
        : [],
      societyId: event.societyId || {},
    });
    setIsEditing(true);
  };

  // Cancel editing
  const handleCancel = () => {
    setIsEditing(false);
    setEditData(null);
  };

  // Save edits (with FormData for file upload)
const handleSave = async() => {
  const formData = new FormData();

  // Basic event fields
  formData.append("name", editData.name);
  formData.append("eventType", editData.eventType);
  formData.append("date", editData.date);
  formData.append("time", editData.time);
  formData.append("location", editData.location);
  formData.append("description", editData.description);
  formData.append("societyId", editData.societyId?._id);

  // Append speakers as JSON (excluding files)
  const speakersWithoutFiles = editData.speakers.map(({ pictureFile, ...rest }) => rest);
  formData.append("speakers", JSON.stringify(speakersWithoutFiles));

  // Append speaker files separately
  editData.speakers.forEach((speaker, idx) => {
    if (speaker.pictureFile) {
      formData.append(`speakerFiles[${idx}]`, speaker.pictureFile);
    }
  });

  // Append guests as JSON (excluding files)
  const guestsWithoutFiles = editData.guests.map(({ pictureFile, ...rest }) => rest);
  formData.append("guests", JSON.stringify(guestsWithoutFiles));

  // Append guest files separately
  editData.guests.forEach((guest, idx) => {
    if (guest.pictureFile) {
      formData.append(`guestFiles[${idx}]`, guest.pictureFile);
    }
  });

  // Dispatch update
  try {
    const result = await dispatch(updateEvent(event._id, formData));
    
    if (result.success || result.message || result.updatedEvent) {
      message.success(result.message || "Event updated successfully");
      setIsEditing(false);
      setEditData(null);
      await dispatch(getEventbyId(eventId));
    } else {
      message.error(result?.message || "Failed to update event");
    }
  } catch (error) {
    console.error("Error updating event:", error);
    message.error(error.message || "An error occurred while updating the event");
  }
};

  // Handle input changes
  const handleChange = (field, value) => {
    setEditData((prev) => ({ ...prev, [field]: value }));
  };

  // Speakers/guests array handlers
  const handleSpeakerChange = (idx, key, value) => {
    const updated = [...editData.speakers];
    updated[idx][key] = value;
    setEditData((prev) => ({ ...prev, speakers: updated }));
  };
  const handleAddSpeaker = () => {
    setEditData((prev) => ({ ...prev, speakers: [...prev.speakers, { name: "", email: "", phone: "", designation: "", picture: "", pictureFile: null }] }));
  };
  const handleRemoveSpeaker = (idx) => {
    const updated = [...editData.speakers];
    updated.splice(idx, 1);
    setEditData((prev) => ({ ...prev, speakers: updated }));

    // Dispatch update request immediately after removing a speaker
    const formData = new FormData();
    formData.append("speakers", JSON.stringify(updated));
    dispatch(updateEvent(event._id, formData));
  };
  const handleGuestChange = (idx, key, value) => {
    const updated = [...editData.guests];
    updated[idx][key] = value;
    setEditData((prev) => ({ ...prev, guests: updated }));
  };
  const handleAddGuest = () => {
    setEditData((prev) => ({ ...prev, guests: [...prev.guests, { name: "", email: "", phone: "", designation: "", picture: "", pictureFile: null }] }));
  };
  const handleRemoveGuest = (idx) => {
    const updated = [...editData.guests];
    updated.splice(idx, 1);
    setEditData((prev) => ({ ...prev, guests: updated }));
  };

  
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
    

  // Delete handler
  const handleDelete = (event) => {
    if(window.confirm("Are you sure you want to delete this event?")) {
     dispatch(deleteEvent(event._id));
     message.success("Event deleted successfully!");
     if(userSocietyRole === "admin") {
       navigate(`/president/profile`);
     } else {
       navigate(`/lead/profile`);
     }
    }
  };

  if (loading) return <Loader />;
  if (error) return (
    <div className="max-w-4xl mx-auto p-6 text-center">
      <h2 className="text-xl font-bold text-red-600 mb-2">Error</h2>
      <p className="text-red-500">{error}</p>
    </div>
  );
  if (!event || !event._id) return (
    <div className="max-w-4xl mx-auto p-6 text-center">
      <h2 className="text-xl font-bold text-gray-600 mb-2">Event Not Found</h2>
      <p className="text-gray-500">The event you are looking for does not exist.</p>
    </div>
  );

  // Format date and time
  const eventDate = new Date(event.date || event.dateOfEvent);
  const formattedDate = format(eventDate, "EEEE, MMMM do yyyy");
  const formattedTime = event.time || format(eventDate, "h:mm a");

  // Find the user's role in the currently logged-in society

const userSociety = societies?.find(soc => soc.societyId?._id === SocietyId);

const userSocietyRole = userSociety?.role?.toLowerCase();

const isAdminOrLead = ["admin", "president", "lead", "vice-president"].includes(userSocietyRole);
    const formatRegistrationDate = (dateString) => {
    return format(new Date(dateString), "MMM dd, yyyy 'at' h:mm a");
  };
  
  return (
    <><div className="min-h-screen bg-white py-6 px-2 sm:px-6">
      <div className="max-w-7xl mx-auto bg-white rounded-2xl shadow-xl border border-blue-100 p-4 sm:p-8 flex flex-col gap-6 sm:gap-8">
        {/* Header row: Event name, type, society, actions */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 sm:gap-6 mb-4">
          <div className="flex items-center gap-6">
            <div className="h-16 w-16 sm:h-20 sm:w-20 rounded-2xl bg-gray-100 overflow-hidden flex items-center justify-center">
              {event.societyId?.picture?.url ? (
                <img
                  src={event.societyId.picture.url}
                  alt={event.societyId.Societyname}
                  className="h-full w-full object-cover" />
              ) : (
                <span className="text-3xl text-gray-400 font-bold">
                  {event.societyId?.Societyname?.charAt(0)}
                </span>
              )}
            </div>
            <div>
              {isEditing ? (
                <input
                  type="text"
                  className="text-3xl font-bold text-blue-700 mb-1 border-b border-blue-200 focus:outline-none px-2 py-1 w-full"
                  value={editData.name}
                  onChange={e => handleChange("name", e.target.value)} />
              ) : (
                <h1 className="text-3xl font-bold text-blue-700 mb-1">{event.name}</h1>
              )}
              <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                {isEditing ? (
                  <>
                    <input
                      type="text"
                      className="text-blue-600 font-medium text-lg border-b border-blue-200 focus:outline-none px-2 py-1"
                      value={editData.societyId?.Societyname || ""}
                      onChange={e => setEditData(prev => ({ ...prev, societyId: { ...prev.societyId, Societyname: e.target.value } }))} />
                    <span className="text-gray-500">•</span>
                    <input
                      type="text"
                      className="text-gray-600 capitalize text-lg border-b border-gray-200 focus:outline-none px-2 py-1"
                      value={editData.eventType}
                      onChange={e => handleChange("eventType", e.target.value)} />
                  </>
                ) : (
                  <>
                    <span className="text-blue-600 font-medium text-lg">{event.societyId?.Societyname}</span>
                    <span className="text-gray-500">•</span>
                    <span className="text-gray-600 capitalize text-lg">{event.eventType}</span>
                  </>
                )}
              </div>
            </div>
          </div>
          <div></div>
            {/* Register + Admin controls */}
<div className="flex gap-4 items-center">
  {/* Register button: only when NOT editing and event is upcoming */}
  {(!isEditing && (!event.date || new Date(event.date) > new Date())) && (
    event.attendees && user && event.attendees.some(a => a.email === user.email) ? (
      <span className="px-6 py-3 h-auto font-semibold text-green-600 bg-green-50 rounded-lg hidden sm:inline-flex items-center justify-center">Registered</span>
    ) : (
      <Button
        type="primary"
        size="large"
        className="bg-blue-600 hover:bg-blue-700 px-6 py-3 h-auto font-semibold hidden sm:inline-flex"
        onClick={() => handleRegisterEvent(event)}
        icon={event.paid ? <CreditCardOutlined /> : <CheckCircleOutlined />}
      >
        {event.paid ? "Register (Paid)" : "Register Now"}
      </Button>
    )
  )}

  {/* Admin/Lead controls: always rendered for admins/leads (so Save/Cancel can appear) */}
  {isAdminOrLead && (!event.date || new Date(event.date) > new Date()) && (
    <div className="flex gap-2 items-center">
      {!isEditing ? (
        <Button
          className="p-2 text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded-full"
          onClick={handleEdit}
        >
          <Edit />
        </Button>
      ) : (
        <>
          <Button
            className="px-4 py-2 bg-blue-600 text-white rounded-lg mr-2"
            onClick={handleSave}
          >
            Save
          </Button>
          <Button
            className="px-4 py-2 bg-gray-300 text-gray-700 rounded-lg"
            onClick={handleCancel}
          >
            Cancel
          </Button>
        </>
      )}

      <Button
        className="p-2 text-gray-500 hover:text-red-600 hover:bg-red-50 rounded-full"
        onClick={() => handleDelete(event)}
      >
        <Delete />
      </Button>
    </div>
  )}
</div>

              </div>
        
        {/* Main content area with two columns */}
        <div className="flex flex-col lg:flex-row gap-6 sm:gap-8">
          {/* Left column - Event details, speakers, guests */}
          <div className="flex-1">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-8 mb-6 sm:mb-8">
              {/* Date & Time */}
              <div className="flex flex-col gap-2">
                <h3 className="text-sm font-medium text-gray-500 mb-1">DATE & TIME</h3>
                {isEditing ? (
                  <>
                    <input
                      type="date"
                      className="text-gray-900 font-semibold border-b border-gray-200 focus:outline-none px-2 py-1"
                      value={editData.date?.slice(0, 10) || ""}
                      onChange={e => handleChange("date", e.target.value)} />
                    <input
                      type="time"
                      className="text-gray-600 border-b border-gray-200 focus:outline-none px-2 py-1"
                      value={editData.time}
                      onChange={e => handleChange("time", e.target.value)} />
                  </>
                ) : (
                  <>
                    <p className="text-gray-900 font-semibold">{formattedDate}</p>
                    <p className="text-gray-600">{formattedTime}</p>
                  </>
                )}
              </div>
              {/* Location */}
              <div className="flex flex-col gap-2">
                <h3 className="text-sm font-medium text-gray-500 mb-1">LOCATION</h3>
                {isEditing ? (
                  <input
                    type="text"
                    className="text-gray-900 font-semibold border-b border-gray-200 focus:outline-none px-2 py-1"
                    value={editData.location}
                    onChange={e => handleChange("location", e.target.value)} />
                ) : (
                  <p className="text-gray-900 font-semibold">{event.location || "To be announced"}</p>
                )}
              </div>
             {/* Attendees */}
             <div className="flex flex-col gap-2">
  <h3 className="text-sm font-medium text-gray-500 mb-1">ATTENDEES</h3>
  <div className="flex items-center gap-2">
    <p className="text-gray-900 font-semibold">{event.attendees?.length || 0} registered</p>
    {event.attendees?.length > 0 && (userSocietyRole === "lead" || userSocietyRole === "admin" || userSocietyRole === "president" || userSocietyRole === "vice-president") && (
      <Button
        type="text"
        size="small"
        onClick={() => setShowAttendees(!showAttendees)}
        className="text-blue-600 hover:text-blue-800 flex items-center"
        icon={showAttendees ? <EyeInvisibleOutlined /> : <EyeOutlined />}
      >
        {showAttendees ? 'Hide List' : 'View List'}
      </Button>
    )}
  </div>
</div>
              {/* Register Button for mobile */}
              <div className="lg:hidden flex items-center justify-center">
                {(!isEditing && (!event.date || new Date(event.date) > new Date())) && (
                  event.attendees && user && event.attendees.some(a => a.email === user.email) ? (
                    <span className="w-full text-center py-3 font-semibold text-green-600 bg-green-50 rounded-lg">Registered</span>
                  ) : (
                    <Button
                      type="primary"
                      size="large"
                      className="bg-blue-600 hover:bg-blue-700 w-full py-3 font-semibold"
                      onClick={() => handleRegisterEvent(event)}
                      icon={event.paid ? <CreditCardOutlined /> : <CheckCircleOutlined />}
                    >
                      {event.paid ? "Register (Paid)" : "Register Now"}
                    </Button>
                  )
                )}
              </div>
            </div>

             {/* Attendees Section */}
            {showAttendees && (
              <EnhancedAttendeesSection 
                attendees={event.attendees} 
                event={event}
                isPaid={event.paid}
              />
            )}

           {/* Speakers & Guests row */}
<div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-12">
  {/* Speakers */}
  <div>
    <h3 className="text-sm font-medium text-gray-500 mb-2">SPEAKERS</h3>
    {isEditing ? (
      <div className="flex flex-col gap-4">
        {(editData.speakers.length === 0) && (
          <div className="text-gray-400">No speakers added yet.</div>
        )}
        {editData.speakers.map((speaker, idx) => (
          <div key={idx} className="flex flex-col gap-3 bg-gray-50 rounded-lg p-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <input
                type="text"
                placeholder="Name"
                className="border-b border-gray-200 px-2 py-1 w-full"
                value={speaker.name}
                onChange={e => handleSpeakerChange(idx, "name", e.target.value)} />
              <input
                type="text"
                placeholder="Email"
                className="border-b border-gray-200 px-2 py-1 w-full"
                value={speaker.email}
                onChange={e => handleSpeakerChange(idx, "email", e.target.value)} />
              <input
                type="text"
                placeholder="Company"
                className="border-b border-gray-200 px-2 py-1 w-full"
                value={speaker.company}
                onChange={e => handleSpeakerChange(idx, "company", e.target.value)} />
              <input
                type="text"
                placeholder="Designation"
                className="border-b border-gray-200 px-2 py-1 w-full"
                value={speaker.designation}
                onChange={e => handleSpeakerChange(idx, "designation", e.target.value)} />
            </div>
            <div className="flex flex-col items-start gap-2">
              <label className="text-sm font-medium text-gray-700">Profile Picture</label>
              <input
                type="file"
                accept="image/*"
                className="w-full text-sm"
                onChange={e => {
                  const file = e.target.files[0];
                  if (file) {
                    if (file.size > 2 * 1024 * 1024) {
                      message.error('Speaker picture must be less than 2MB');
                      return;
                    }
                    // For preview
                    const reader = new FileReader();
                    reader.onloadend = () => {
                      handleSpeakerChange(idx, "picture", reader.result);
                      handleSpeakerChange(idx, "pictureFile", file);
                    };
                    reader.readAsDataURL(file);
                  } else {
                    handleSpeakerChange(idx, "picture", "");
                    handleSpeakerChange(idx, "pictureFile", null);
                  }
                }} />
              {speaker.picture && (
                <img src={speaker.picture} alt="Preview" className="w-16 h-16 rounded-full object-cover border mt-2" />
              )}
            </div>
            <button className="text-red-500 text-sm font-medium mt-2" onClick={() => handleRemoveSpeaker(idx)}>
              Remove Speaker
            </button>
          </div>
        ))}
        <button className="mt-2 px-4 py-2 bg-blue-100 text-blue-700 rounded font-medium" onClick={handleAddSpeaker}>
          Add Speaker
        </button>
      </div>
    ) : (
      event.speakers?.length > 0 ? (
        <ul className="divide-y divide-gray-200 bg-white rounded-lg shadow">
          {event.speakers.map((speaker, index) => (
            <li key={index} className="flex items-center gap-4 px-4 py-3">
              <div className="flex-1 min-w-0">
                <div className="font-semibold text-gray-900 text-base break-words">{speaker.name}</div>
                <div className="text-xs text-gray-600 break-words mt-0.5">{speaker.email}</div>
                <div className="text-xs text-gray-600 break-words mt-0.5">{speaker.company}</div>
                {speaker.designation && (
                  <div className="text-xs text-gray-400 break-words mt-0.5">{speaker.designation}</div>
                )}
              </div>
              <img
                src={speaker.picture?.url || '/default-avatar.png'}
                alt={speaker.name}
                className="w-12 h-12 rounded-full object-cover border border-gray-200 ml-2" />
            </li>
          ))}
        </ul>
      ) : (
        <div className="text-gray-400">No speakers added yet.</div>
      )
    )}
  </div>
  {/* Guests */}
  <div>
    <h3 className="text-sm font-medium text-gray-500 mb-2">SPECIAL GUESTS</h3>
    {isEditing ? (
      <div className="flex flex-col gap-4">
        {(editData.guests.length === 0) && (
          <div className="text-gray-400">No guests added yet.</div>
        )}
        {editData.guests.map((guest, idx) => (
          <div key={idx} className="flex flex-col gap-3 bg-gray-50 rounded-lg p-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <input
                type="text"
                placeholder="Name"
                className="border-b border-gray-200 px-2 py-1 w-full"
                value={guest.name}
                onChange={e => handleGuestChange(idx, "name", e.target.value)} />
              <input
                type="text"
                placeholder="Email"
                className="border-b border-gray-200 px-2 py-1 w-full"
                value={guest.email}
                onChange={e => handleGuestChange(idx, "email", e.target.value)} />
              <input
                type="text"
                placeholder="Company"
                className="border-b border-gray-200 px-2 py-1 w-full"
                value={guest.company}
                onChange={e => handleGuestChange(idx, "company", e.target.value)} />
              <input
                type="text"
                placeholder="Designation"
                className="border-b border-gray-200 px-2 py-1 w-full"
                value={guest.designation}
                onChange={e => handleGuestChange(idx, "designation", e.target.value)} />
            </div>
            <div className="flex flex-col items-start gap-2">
              <label className="text-sm font-medium text-gray-700 mb-2 flex items-center">
                <IdcardOutlined className="mr-2 text-blue-500" />
                Profile Picture
              </label>
              <input
                type="file"
                accept="image/*"
                className="w-full text-sm"
                onChange={e => {
                  const file = e.target.files[0];
                  if (file) {
                    if (file.size > 2 * 1024 * 1024) {
                      message.error('Guest picture must be less than 2MB');
                      return;
                    }
                    // For preview
                    const reader = new FileReader();
                    reader.onloadend = () => {
                      handleGuestChange(idx, "picture", reader.result);
                      handleGuestChange(idx, "pictureFile", file);
                    };
                    reader.readAsDataURL(file);
                  } else {
                    handleGuestChange(idx, "picture", "");
                    handleGuestChange(idx, "pictureFile", null);
                  }
                }} />
              {guest.picture && (
                <img src={guest.picture} alt="Preview" className="w-16 h-16 rounded-full object-cover border mt-2" />
              )}
            </div>
            <button className="text-red-500 text-sm font-medium mt-2" onClick={() => handleRemoveGuest(idx)}>
              Remove Guest
            </button>
          </div>
        ))}
        <button className="mt-2 px-4 py-2 bg-blue-100 text-blue-700 rounded font-medium" onClick={handleAddGuest}>
          Add Guest
        </button>
      </div>
    ) : (
      event.guests?.length > 0 ? (
        <ul className="divide-y divide-gray-200 bg-white rounded-lg shadow">
          {event.guests.map((guest, index) => (
            <li key={index} className="flex items-center gap-4 px-4 py-3">
              <div className="flex-1 min-w-0">
                <div className="font-semibold text-gray-900 text-base break-words">{guest.name}</div>
                <div className="text-xs text-gray-600 break-words mt-0.5">{guest.email}</div>
                <div className="text-xs text-gray-600 break-words mt-0.5">{guest.company}</div>
                {guest.designation && (
                  <div className="text-xs text-gray-400 break-words mt-0.5">{guest.designation}</div>
                )}
              </div>
              <img
                src={guest.picture?.url || '/default-avatar.png'}
                alt={guest.name}
                className="w-12 h-12 rounded-full object-cover border border-gray-200 ml-2" />
            </li>
          ))}
        </ul>
      ) : (
        <div className="text-gray-400">No guests added yet.</div>
      )
    )}
  </div>
</div>
          </div>

          {/* Right column - Description */}
          <div className="lg:w-1/3">
            <div className="flex flex-col gap-2 bg-gray-50 p-4 rounded-lg">
              <h3 className="text-sm font-medium text-gray-500 mb-1">DESCRIPTION</h3>
              {isEditing ? (
                <textarea
                  className="text-gray-800 whitespace-pre-line border border-gray-200 focus:outline-none px-3 py-2 w-full rounded min-h-[200px]"
                  value={editData.description}
                  onChange={e => handleChange("description", e.target.value)} />
              ) : (
                <p className="text-gray-800 whitespace-pre-line">{event.description || "No description provided."}</p>
              )}
            </div>
          </div>
        </div>

        {/* Society info at bottom */}
        <div className="mt-8 pt-8 border-t border-gray-200 flex flex-col sm:flex-row items-center gap-4 sm:gap-6">
          <div className="h-12 w-12 sm:h-16 sm:w-16 rounded-full bg-gray-200 overflow-hidden">
            {event.societyId?.picture?.url ? (
              <img
                src={event.societyId.picture.url}
                alt={event.societyId.Societyname}
                className="h-full w-full object-cover" />
            ) : (
              <div className="h-full w-full flex items-center justify-center text-gray-500 text-2xl font-bold">
                {event.societyId?.Societyname?.charAt(0)}
              </div>
            )}
          </div>
          <div>
            {isEditing ? (
              <>
                <input
                  type="text"
                  className="font-medium text-gray-900 text-lg border-b border-gray-200 focus:outline-none px-2 py-1 mb-1"
                  value={editData.societyId?.Societyname || ""}
                  onChange={e => setEditData(prev => ({ ...prev, societyId: { ...prev.societyId, Societyname: e.target.value } }))} />
                <input
                  type="text"
                  className="text-sm text-gray-500 border-b border-gray-200 focus:outline-none px-2 py-1 mb-1"
                  value={editData.societyId?.university || ""}
                  onChange={e => setEditData(prev => ({ ...prev, societyId: { ...prev.societyId, university: e.target.value } }))} />
                <input
                  type="text"
                  className="text-sm text-gray-500 mt-1 border-b border-gray-200 focus:outline-none px-2 py-1"
                  value={editData.societyId?.PresidentName || ""}
                  onChange={e => setEditData(prev => ({ ...prev, societyId: { ...prev.societyId, PresidentName: e.target.value } }))} />
              </>
            ) : (
              <>
                <h4 className="font-medium text-gray-900 text-lg">{event.societyId?.Societyname}</h4>
                <p className="text-sm text-gray-500">{event.societyId?.university}</p>
                <p className="text-sm text-gray-500 mt-1">President: {event.societyId?.PresidentName}</p>
              </>
            )}
          </div>
        </div>
      </div>
  </div>
  <Modal
      title={<div className="flex items-center space-x-2">
        <CreditCardOutlined className="text-blue-600 text-lg" />
        <span className="text-lg font-semibold">Paid Event Registration</span>
      </div>}
      open={showPaidModal}
      onCancel={() => { setShowPaidModal(false); setSelectedPaidEvent(null); setTransactionId(''); setPaymentDate(null); } }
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
                <label className="text-sm font-medium text-gray-700 mb-2 flex items-center">
                  <IdcardOutlined className="mr-2 text-blue-500" />
                  Transaction ID
                </label>
                <Input
                  placeholder="Enter your bank transaction ID"
                  value={transactionId}
                  onChange={e => setTransactionId(e.target.value)}
                  size="large"
                  prefix={<CreditCardOutlined className="text-gray-400" />}
                  className="w-full" />
                <p className="text-xs text-gray-500 mt-1">Found in your bank statement or payment confirmation</p>
              </div>

              <div className="mb-4">
                <label className="text-sm font-medium text-gray-700 mb-2 flex items-center">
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
                  placeholder="Select payment date" />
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

export default EventDetails;
