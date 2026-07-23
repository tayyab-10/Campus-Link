import React, { useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { getsocietyBySocietyId, getSocietyMembers, getSocietyPhotos, likeSocietyPhoto, uploadSocietyPhoto } from "../../Actions/societyactions";
import { GetAllSocietyTeams } from "../../Actions/TeamActions";
import { getAllSocietyEvents } from "../../Actions/EventAction";
import { getSocietyPosts, toggleLike, deletePost, addComment, deleteComment, sharePost, listenForPostUpdates } from "../../Actions/PostActions";
import { now } from "moment";
import PostCreateForm from "./PostCreateForm";
import PostFeed from "./PostFeed";

// Ant Design Icons & Components
import { HeartOutlined, HeartFilled, UploadOutlined, UserOutlined, TeamOutlined, CalendarOutlined, GlobalOutlined, InfoCircleOutlined, MessageOutlined } from "@ant-design/icons";
import { Avatar, Card, Carousel, Tag, Divider, Skeleton, Button, Tooltip } from "antd";
const { Meta } = Card;

const SocietyDetail = () => {
  // Show error message from backend if error exists

  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { user } = useSelector((state) => state.User);
  const { society, error, loading } = useSelector((state) => state.SingleSocietyReducer);
  const { members, filteredMembers: leads } = useSelector((state) => state.GetSocietyMembers);
  const { totalteams: teams } = useSelector((state) => state.CreateTeams);
  const { events } = useSelector((state) => state.getuserEvents);

  const pastEvents = events?.filter((event) => {
    const eventDate = new Date(event.dateOfEvent || event.date);
    return eventDate < now();
  });
  const upcomingEvents = events?.filter((event) => {
      const eventDate = new Date(event.dateOfEvent || event.date);
      return eventDate >= now();
    });

  useEffect(() => {
    dispatch(getsocietyBySocietyId(id));
    dispatch(getSocietyMembers(id, "lead"));
    dispatch(GetAllSocietyTeams(id));
    dispatch(getAllSocietyEvents(id));
    listenForPostUpdates(dispatch);
    // dispatch(getSocietyPhotos(id));
  }, [id, dispatch]);

  const handleLike = (photoId, liked) => {
    // dispatch(likeSocietyPhoto(id, photoId, !liked));
  };

  if (loading) {
    return (
      <div className="max-w-6xl mx-auto p-4 md:p-6">
        <Skeleton avatar paragraph={{ rows: 4 }} active />
        <Divider />
        <Skeleton paragraph={{ rows: 3 }} active />
        <Divider />
        <Skeleton paragraph={{ rows: 2 }} active />
      </div>
    );
  }

  if (!society) {
    return <div className="text-center py-10">Society not found.</div>;
  }

  return (
    <div className="max-w-6xl mx-auto p-4 md:p-6 space-y-8">
      {/* Hero Header Section */}
      <section className="relative rounded-2xl overflow-hidden shadow-lg mb-12 bg-white">
        <img
          src={society.picture?.url || "https://via.placeholder.com/1200x300?text=Society+Banner"}
          alt={`${society.Societyname} banner`}
          className="w-full h-48 md:h-64 object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-6">
          <div className="flex flex-col md:flex-row items-center md:items-end gap-4 w-full">
            <Avatar
              size={{ xs: 80, sm: 100, md: 120 }}
              src={society.picture?.url}
              icon={<UserOutlined />}
              className="border-4 border-white shadow-2xl"
            />
            <div className="text-white text-center md:text-left">
              <h1 className="text-2xl md:text-4xl font-bold mb-1 drop-shadow-md">{society.Societyname}</h1>
              <p className="text-sm md:text-lg opacity-90 max-w-2xl drop-shadow">{society.mission}</p>
            </div>
          </div>
        </div>
      </section>


      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content Column */}
        <div className="lg:col-span-2 space-y-8">
          {/* About Section */}
          <Card>
            <Meta
              avatar={<InfoCircleOutlined className="text-blue-500 text-lg" />}
              title="About Us"
              className="mb-4"
            />
            <p className="text-gray-700 whitespace-pre-line">{society.description || "No description provided."}</p>
            <Divider />
            <div>
              <h4 className="font-semibold mb-2">Social Links</h4>
              <div className="flex flex-wrap gap-3">
                {society.social_links && society.social_links.length > 0 ? (
                  society.social_links.map((link) => (
                    <a
                      key={link._id}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-full transition-colors duration-200"
                    >
                      <GlobalOutlined />
                      <span className="text-sm font-medium">{link.name}</span>
                    </a>
                  ))
                ) : (
                  <span className="text-gray-400 text-sm">No social links available.</span>
                )}
              </div>
            </div>
          </Card>

          {/* Leadership & Members Section */}
          <Card>
            <Meta
              avatar={<UserOutlined className="text-green-500 text-lg" />}
              title="Our People"
            />
            <Divider />

            {/* Leads */}
            <div className="mb-6">
              <div className="flex justify-between items-center mb-4">
                <h3 className="font-semibold text-lg flex items-center gap-2">
                  <TeamOutlined /> Leadership
                </h3>
                <Tag color="blue">{leads?.length || 0} Leads</Tag>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                {leads?.map((lead) => (
                  <Tooltip key={lead._id} title={lead.userId?.name}>
                    <div className="flex flex-col items-center text-center">
                      <Avatar
                        size={64}
                        src={lead.userId?.avatar?.url}
                        icon={<UserOutlined />}
                        className="mb-2 shadow-md"
                      />
                      <span className="text-sm font-medium block truncate w-full">{lead.userId?.name}</span>
                      <span className="text-xs text-gray-500">Lead</span>
                    </div>
                  </Tooltip>
                ))}
                {(!leads || leads.length === 0) && (
                  <div className="col-span-full text-center text-gray-400 py-4">
                    No leadership information available.
                  </div>
                )}
              </div>
            </div>

            {/* General Members */}
            <div>
              <div className="flex justify-between items-center mb-4">
                <h3 className="font-semibold text-lg">Members</h3>
                <Tag color="green">{members?.length || 0} Members</Tag>
              </div>
              <div className="flex flex-wrap gap-3">
                {members?.slice(0, 20).map((member) => (
                  <Tooltip key={member._id} title={member.userId?.name}>
                    <Avatar
                      size="default"
                      src={member.userId?.avatar?.url}
                      icon={<UserOutlined />}
                      className="shadow-sm"
                    />
                  </Tooltip>
                ))}
                {members && members.length > 20 && (
                  <Avatar size="default" className="bg-gray-300">
                    +{members.length - 20}
                  </Avatar>
                )}
                {(!members || members.length === 0) && (
                  <span className="text-gray-400 text-sm">No members yet.</span>
                )}
              </div>
            </div>
          </Card>

          {/* Teams Section */}
          {teams && teams.length > 0 && (
            <Card>
              <Meta
                avatar={<TeamOutlined className="text-purple-500 text-lg" />}
                title="Our Teams"
              />
              <Divider />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {teams.map((team) => {
                  const teamMembers = members?.filter(m => m.teamId && m.teamId._id === team._id) || [];
                  const teamLead = teamMembers.find(m => m.role === 'lead');
                  return (
                    <Card key={team._id} onClick={() => navigate(`/team/${team._id}`)} size="small" className="shadow-sm hover:shadow-md transition-shadow">
                      <Meta
                        title={team.name}
                        description={
                          <div>
                            <p className="text-xs text-gray-600 mb-2">{team.description}</p>
                            {teamLead && (
                              <div className="flex items-center gap-2 mb-2">
                                <span className="text-xs font-semibold">Lead:</span>
                                <Avatar size="small" src={teamLead.userId?.avatar?.url} />
                                <span className="text-xs">{teamLead.userId?.name}</span>
                              </div>
                            )}
                            <div className="flex items-center gap-1">
                              <UserOutlined className="text-xs" />
                              <span className="text-xs">
                                {teamMembers.length} member{teamMembers.length !== 1 ? 's' : ''}
                              </span>
                            </div>
                          </div>
                        }
                      />
                    </Card>
                  );
                })}
              </div>
            </Card>
          )}

         {/* Posts Section */}
<Card>
  <Meta
    avatar={<MessageOutlined className="text-purple-500 text-lg" />}
    title="Society Posts"
    description="Latest updates and discussions"
    className="mb-4"
  />
  <Divider />
  <PostCreateForm societyId={id} />
  <PostFeed societyId={id} />
</Card>
        </div>

        {/* Sidebar Column */}
        <div className="space-y-6">

           {/* upcoming Events Carousel */}
          {upcomingEvents && upcomingEvents.length > 0 && (
  <Card>
    <Meta
      avatar={<CalendarOutlined className="text-orange-500 text-lg" />}
      title="Upcoming Events"
      className="mb-4"
    />
    <Carousel
      dots
      arrows
      className="rounded-lg overflow-hidden"
      adaptiveHeight
    >
      {upcomingEvents.map((event) => {
        // Format the date from the event model (event.date is a Date object)
        const eventDate = new Date(event.date).toLocaleDateString('en-US', {
          year: 'numeric',
          month: 'short',
          day: 'numeric'
        });

        // Find a suitable image: use the first speaker's picture, a guest's picture, or a placeholder
        const eventImage = event.speakers?.[0]?.picture?.url || 
                           event.guests?.[0]?.picture?.url || 
                           "https://via.placeholder.com/300x150?text=Event";

        return (
          <div key={event._id} className="relative h-48 cursor-pointer" 
               onClick={() => navigate(`/event/${event._id}`)}>
            <img
              src={eventImage}
              alt={event.name}
              className="w-full h-full object-cover rounded"
            />
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-3 text-white">
              <h4 className="font-bold text-sm truncate">{event.name}</h4>
              <p className="text-xs opacity-80">
                {eventDate} • {event.time} {/* Display the time from the model */}
              </p>
              <p className="text-xs opacity-80 truncate">
                {event.location} {/* Display the location from the model */}
              </p>
              {/* Optional: Show attendee count */}
              <p className="text-xs opacity-80 mt-1">
                {event.attendees?.length || 0} attendees
              </p>
            </div>
          </div>
        );
      })}
    </Carousel>
  </Card>
)}
          {/* Past Events Carousel */}
          {pastEvents && pastEvents.length > 0 && (
  <Card>
    <Meta
      avatar={<CalendarOutlined className="text-orange-500 text-lg" />}
      title="Past Events"
      className="mb-4"
    />
    <Carousel
      dots
      arrows
      className="rounded-lg overflow-hidden"
      adaptiveHeight
    >
      {pastEvents.map((event) => {
        // Format the date from the event model (event.date is a Date object)
        const eventDate = new Date(event.date).toLocaleDateString('en-US', {
          year: 'numeric',
          month: 'short',
          day: 'numeric'
        });

        // Find a suitable image: use the first speaker's picture, a guest's picture, or a placeholder
        const eventImage = event.speakers?.[0]?.picture?.url || 
                           event.guests?.[0]?.picture?.url || 
                           "https://via.placeholder.com/300x150?text=Event";

        return (
          <div key={event._id} className="relative h-48 cursor-pointer" 
               onClick={() => navigate(`/${event._id}`)}>
            <img
              src={eventImage}
              alt={event.name}
              className="w-full h-full object-cover rounded"
            />
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-3 text-white">
              <h4 className="font-bold text-sm truncate">{event.name}</h4>
              <p className="text-xs opacity-80">
                {eventDate} • {event.time} {/* Display the time from the model */}
              </p>
              <p className="text-xs opacity-80 truncate">
                {event.location} {/* Display the location from the model */}
              </p>
              {/* Optional: Show attendee count */}
              <p className="text-xs opacity-80 mt-1">
                {event.attendees?.length || 0} attendees
              </p>
            </div>
          </div>
        );
      })}
    </Carousel>
  </Card>
)}
  {/* President Card - styled like Stats Card */}
      {members && members.length > 0 && (() => {
        const president = members.find(m => m.role === 'admin');
        if (!president) return null;
        return (
          <Card className="w-full max-w-full shadow-md rounded-2xl border border-gray-100 bg-white">
            <Meta title="President" className="mb-2" />
            <Divider className="my-4" />
            <div className="flex flex-col items-center justify-center gap-2 pb-2">
              <Avatar size={72} src={president.userId?.avatar?.url} className="border-2 border-blue-300 shadow mb-2" />
              <span className="text-lg font-bold text-blue-800">{president.userId?.name}</span>
              <span className="text-sm text-blue-600">President</span>
              <span className="text-sm text-gray-700">{president.userId?.email}</span>
              <span className="text-xs text-gray-500">{president.userId?.university}</span>
              <span className="text-xs text-gray-400 mt-1">Joined: {new Date(president.dateOfJoining).toLocaleDateString()}</span>
            </div>
          </Card>
        );
      })()}
          {/* Stats / Quick Actions Card */}
          <Card>
            <Meta title="Society Stats" />
            <Divider className="my-4" />
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-600">Total Members</span>
                <Tag color="blue">{members?.length || 0}</Tag>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Teams</span>
                <Tag color="green">{teams?.length || 0}</Tag>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Past Events</span>
                <Tag color="orange">{pastEvents?.length || 0}</Tag>
              </div>
               <div className="flex justify-between">
                <span className="text-gray-600">Upcoming Events</span>
                <Tag color="orange">{upcomingEvents?.length || 0}</Tag>
              </div>
              {/* <div className="flex justify-between">
                <span className="text-gray-600">Photos</span>
                <Tag color="red">{photos?.length || 0}</Tag>
              </div> */}
            </div>
            {/* <Divider className="my-4" /> */}
            {/* Placeholder for Join/Follow Button */}
            {/* <Button type="primary" block>
              Follow Society
            </Button> */}
          </Card>
        </div>
      </div>
    </div>
  );
};

export default SocietyDetail;