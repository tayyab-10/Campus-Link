import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import { getMembersofTeambyId, getTeambyID, updateTeam } from "../../Actions/TeamActions";
import { Avatar, Input, Select, message, Button, Upload, TimePicker } from "antd";
import { EditOutlined, SaveOutlined, CloseOutlined, LinkOutlined, CalendarOutlined, TrophyOutlined, TagOutlined, PlusOutlined, DeleteOutlined } from "@ant-design/icons";
import Loader from "../Loader/Loader";
import moment from "moment" 
import { getSocietyMembers } from "../../Actions/societyactions";
import { getSelectedSociety } from "../../Utils/societyStorage";

const { TextArea } = Input;
const { Option } = Select;

const TeamPage = () => {
  const dispatch = useDispatch();
  const { teamId } = useParams();
  const [isEditing, setIsEditing] = useState(false);
  const [editedTeam, setEditedTeam] = useState(null);
  const [newTag, setNewTag] = useState("");
  const [newAchievement, setNewAchievement] = useState({ title: "", description: "", date: "" });
  const [pictureFile, setPictureFile] = useState(null);

  const { team, loading, error } = useSelector((state) => state.CreateTeams || {});
  const { teamMembers: members } = useSelector((state) => state.getTeamMembers || {});
  const { user } = useSelector((state) => state.User || {});
  const {members: societyMembers,filteredMembers: Leads, error: societyMembersError } = useSelector(
      (state) => state.GetSocietyMembers
  );

    const mySocietyMember = societyMembers?.find(soc => soc.userId?._id === user?._id);
    const myRole = mySocietyMember?.role?.toLowerCase();
    const allowedRoles=["admin","vice-president","lead","president"];
    
    const societyId=getSelectedSociety()

  useEffect(() => {
    if (teamId) {
      dispatch(getTeambyID(teamId));
      dispatch(getMembersofTeambyId(teamId));
    }
    dispatch(getSocietyMembers(societyId))
  }, [dispatch, teamId]);

  useEffect(() => {
    if (team) {
      setEditedTeam({
        ...team,
        achievements: Array.isArray(team.achievements) ? team.achievements : [],
        tags: Array.isArray(team.tags) ? team.tags : [],
        socialLinks: typeof team.socialLinks === 'object' && team.socialLinks !== null ? team.socialLinks : {},
        meetingSchedule: typeof team.meetingSchedule === 'object' && team.meetingSchedule !== null ? team.meetingSchedule : {},
      });
    }
  }, [team]);

  const handleEditToggle = () => {
    if (isEditing) {
      // If currently editing, cancel changes
      setEditedTeam({...team});
    }
    setIsEditing(!isEditing);
  };

  const handleSave = () => {
    // Prepare FormData for multipart/form-data
    const formData = new FormData();
    // Always send societyId as a top-level field (string)
    if (editedTeam.societyId && typeof editedTeam.societyId === 'object' && editedTeam.societyId?._id) {
      formData.append('societyId', editedTeam.societyId?._id);
    } else if (editedTeam.societyId) {
      formData.append('societyId', editedTeam.societyId);
    }
    // Append all primitive fields except societyId (already handled)
    Object.entries(editedTeam).forEach(([key, value]) => {
      if (["achievements", "tags", "socialLinks", "meetingSchedule"].includes(key)) {
        formData.append(key, JSON.stringify(value));
      } else if (key !== "picture" && key !== "societyId") {
        formData.append(key, value);
      }
    });
    // Append picture file if changed
    if (pictureFile) {
      formData.append("picture", pictureFile);
    } else if (editedTeam.picture && editedTeam.picture.startsWith("data:")) {
      // If picture is a data URL, convert to Blob
      const arr = editedTeam.picture.split(",");
      const mime = arr[0].match(/:(.*?);/)[1];
      const bstr = atob(arr[1]);
      let n = bstr.length;
      const u8arr = new Uint8Array(n);
      while (n--) {
        u8arr[n] = bstr.charCodeAt(n);
      }
      formData.append("picture", new Blob([u8arr], { type: mime }), "team-picture.png");
    }
    dispatch(updateTeam(teamId, formData));
    setIsEditing(false);
    message.success("Team details updated successfully!");
  };

  const handleInputChange = (field, value) => {
    setEditedTeam(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleMeetingScheduleChange = (field, value) => {
    setEditedTeam(prev => ({
      ...prev,
      meetingSchedule: {
        ...prev.meetingSchedule,
        [field]: value
      }
    }));
  };

  const handleSocialLinkChange = (platform, value) => {
    setEditedTeam(prev => ({
      ...prev,
      socialLinks: {
        ...prev.socialLinks,
        [platform]: value
      }
    }));
  };

  const handleAddTag = () => {
    if (newTag.trim() && !(Array.isArray(editedTeam.tags) ? editedTeam.tags : []).includes(newTag.trim().toLowerCase())) {
      setEditedTeam(prev => ({
        ...prev,
        tags: [...(Array.isArray(prev.tags) ? prev.tags : []), newTag.trim().toLowerCase()]
      }));
      setNewTag("");
    }
  };

  const handleRemoveTag = (tagToRemove) => {
    setEditedTeam(prev => ({
      ...prev,
      tags: (Array.isArray(prev.tags) ? prev.tags : []).filter(tag => tag !== tagToRemove)
    }));
  };

  const handleAddAchievement = () => {
    if (newAchievement.title.trim()) {
      setEditedTeam(prev => ({
        ...prev,
        achievements: [...(Array.isArray(prev.achievements) ? prev.achievements : []), {
          ...newAchievement,
          date: newAchievement.date || new Date().toISOString()
        }]
      }));
      setNewAchievement({ title: "", description: "", date: "" });
    }
  };

  const handleRemoveAchievement = (index) => {
    setEditedTeam(prev => ({
      ...prev,
      achievements: (Array.isArray(prev.achievements) ? prev.achievements : []).filter((_, i) => i !== index)
    }));
  };

  const handleAchievementChange = (index, field, value) => {
    setEditedTeam(prev => {
      const achievementsArr = Array.isArray(prev.achievements) ? prev.achievements : [];
      const updatedAchievements = [...achievementsArr];
      updatedAchievements[index] = {
        ...updatedAchievements[index],
        [field]: value
      };
      return {
        ...prev,
        achievements: updatedAchievements
      };
    });
  };

  if (loading) {
    return (
     <Loader />
    );
  }

  if (error) {
    return (
      <div className="max-w-4xl mx-auto p-6 text-center">
        <h2 className="text-xl font-bold text-red-600 mb-2">Error</h2>
        <p className="text-red-500">{error}</p>
      </div>
    );
  }

  if (!team || !editedTeam) {
    return (
      <div className="max-w-4xl mx-auto p-6 text-center">
        <h2 className="text-xl font-bold text-gray-600 mb-2">Team Not Found</h2>
        <p className="text-gray-500">The team you are looking for does not exist.</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-6 px-2 sm:px-6">
      <div className="max-w-7xl mx-auto bg-white rounded-2xl shadow-xl border border-blue-100 overflow-hidden">
        {/* Team Header with Banner */}
        <div className="relative">
          <div className="h-48 bg-gradient-to-r from-blue-500 to-indigo-600">
            {editedTeam.bannerImage && editedTeam.bannerImage !== "default-team-banner.jpg" ? (
              <img
                src={editedTeam.bannerImage}
                alt={`${editedTeam.name} banner`}
                className="h-full w-full object-cover"
              />
            ) : null}
          </div>
          
          <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/60 to-transparent">
            <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-end justify-between">
              <div className="flex items-end gap-4">
                <div className="flex-shrink-0">
                  <div className="w-24 h-24 rounded-xl bg-white border-4 border-white shadow-lg overflow-hidden flex items-center justify-center relative">
                    {editedTeam.picture && editedTeam.picture !== "default-team-avatar.png" ? (
                      <img
                        src={editedTeam.picture}
                        alt={editedTeam.name}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <span className="text-4xl text-gray-400 font-bold">
                        {editedTeam.name?.charAt(0)}
                      </span>
                    )}
                    {isEditing && allowedRoles.includes(myRole) && (
                      <Upload
                        showUploadList={false}
                        accept="image/*"
                        beforeUpload={file => {
                          setPictureFile(file);
                          const reader = new FileReader();
                          reader.onload = e => {
                            setEditedTeam(prev => ({ ...prev, picture: e.target.result }));
                          };
                          reader.readAsDataURL(file);
                          return false;
                        }}
                      >
                        <Button size="small" style={{ position: 'absolute', bottom: 4, right: 4 }}>
                          Change
                        </Button>
                      </Upload>
                    )}
                  </div>
                </div>
                
                <div className="text-white">
                  <div className="flex items-center gap-3">
                    {isEditing ? (
                      <Input
                        value={editedTeam.name}
                        onChange={(e) => handleInputChange("name", e.target.value)}
                        className="text-3xl font-bold bg-white/20 border-none text-white p-1"
                        placeholder="Team Name"
                      />
                    ) : (
                      <h1 className="text-3xl font-bold">{editedTeam.name}</h1>
                    )}
                  </div>
                  
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-2">
                    <span className="font-medium bg-white/20 px-2 py-1 rounded">
                      {team.societyId?.Societyname}
                    </span>
                    <span className="text-white/80">{team.societyId?.university}</span>
                    {isEditing ? (
                      <Select
                        value={editedTeam.status}
                        onChange={(value) => handleInputChange("status", value)}
                        className="w-32"
                        size="small"
                      >
                        <Option value="active">Active</Option>
                        <Option value="inactive">Inactive</Option>
                        <Option value="archived">Archived</Option>
                      </Select>
                    ) : (
                      <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${
                        editedTeam.status === "active" 
                          ? "bg-green-100 text-green-800" 
                          : editedTeam.status === "inactive"
                          ? "bg-yellow-100 text-yellow-800"
                          : "bg-gray-100 text-gray-800"
                      }`}>
                        {editedTeam.status?.charAt(0).toUpperCase() + editedTeam.status?.slice(1)}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {allowedRoles.includes(myRole) && (
                <div className="flex gap-2">
                  {isEditing ? (
                    <>
                      <Button 
                        icon={<SaveOutlined />} 
                        onClick={handleSave}
                        type="primary"
                      >
                        Save
                      </Button>
                      <Button 
                        icon={<CloseOutlined />} 
                        onClick={handleEditToggle}
                      >
                        Cancel
                      </Button>
                    </>
                  ) : (
                    <Button 
                      icon={<EditOutlined />} 
                      onClick={handleEditToggle}
                      type="primary"
                    >
                      Edit Team
                    </Button>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="p-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content - 2/3 width */}
            <div className="lg:col-span-2 space-y-6">
              {/* Description */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">About</h3>
                {isEditing ? (
                  <TextArea
                    value={editedTeam.description}
                    onChange={(e) => handleInputChange("description", e.target.value)}
                    rows={4}
                    placeholder="Team description"
                  />
                ) : (
                  <p className="text-gray-700 whitespace-pre-line">
                    {editedTeam.description || "No description provided."}
                  </p>
                )}
              </div>

              {/* Meeting Schedule */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3 flex items-center gap-2">
                  <CalendarOutlined /> Meeting Schedule
                </h3>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-gray-500 mb-1">Frequency</p>
                      {isEditing ? (
                        <Select
                          value={editedTeam.meetingSchedule?.frequency || "weekly"}
                          onChange={(value) => handleMeetingScheduleChange("frequency", value)}
                          className="w-full"
                        >
                          <Option value="weekly">Weekly</Option>
                          <Option value="bi-weekly">Bi-weekly</Option>
                          <Option value="monthly">Monthly</Option>
                          <Option value="as-needed">As needed</Option>
                        </Select>
                      ) : (
                        <p className="font-medium capitalize">{editedTeam.meetingSchedule?.frequency || "Not specified"}</p>
                      )}
                    </div>
                    
                    <div>
                      <p className="text-sm text-gray-500 mb-1">Day of Week</p>
                      {isEditing ? (
                        <Select
                          value={editedTeam.meetingSchedule?.dayOfWeek}
                          onChange={(value) => handleMeetingScheduleChange("dayOfWeek", value)}
                          className="w-full"
                          placeholder="Select day"
                        >
                          <Option value="monday">Monday</Option>
                          <Option value="tuesday">Tuesday</Option>
                          <Option value="wednesday">Wednesday</Option>
                          <Option value="thursday">Thursday</Option>
                          <Option value="friday">Friday</Option>
                          <Option value="saturday">Saturday</Option>
                          <Option value="sunday">Sunday</Option>
                        </Select>
                      ) : (
                        <p className="font-medium capitalize">{editedTeam.meetingSchedule?.dayOfWeek || "Not specified"}</p>
                      )}
                    </div>
                    
                    <div>
                      <p className="text-sm text-gray-500 mb-1">Time</p>
                      {isEditing ? (
                        <TimePicker
                          value={editedTeam.meetingSchedule?.time ? moment(editedTeam.meetingSchedule.time, "HH:mm") : null}
                          onChange={(time, timeString) => handleMeetingScheduleChange("time", timeString)}
                          format="HH:mm"
                          className="w-full"
                          minuteStep={5}
                          allowClear
                          placeholder="Select time"
                        />
                      ) : (
                        <p className="font-medium">{editedTeam.meetingSchedule?.time || "Not specified"}</p>
                      )}
                    </div>
                    
                    <div>
                      <p className="text-sm text-gray-500 mb-1">Location</p>
                      {isEditing ? (
                        <Input
                          value={editedTeam.meetingSchedule?.location}
                          onChange={(e) => handleMeetingScheduleChange("location", e.target.value)}
                          placeholder="Meeting location"
                        />
                      ) : (
                        <p className="font-medium">{editedTeam.meetingSchedule?.location || "Not specified"}</p>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Achievements */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3 flex items-center gap-2">
                  <TrophyOutlined /> Achievements
                </h3>
                
                {editedTeam.achievements && editedTeam.achievements.length > 0 ? (
                  <div className="space-y-4">
                    {editedTeam.achievements.map((achievement, index) => (
                      <div key={index} className="bg-gray-50 p-4 rounded-lg border border-gray-200 relative">
                        {isEditing && (
                          <Button
                            icon={<DeleteOutlined />}
                            danger
                            size="small"
                            className="absolute top-2 right-2"
                            onClick={() => handleRemoveAchievement(index)}
                          />
                        )}
                        
                        {isEditing ? (
                          <>
                            <Input
                              value={achievement.title}
                              onChange={(e) => handleAchievementChange(index, "title", e.target.value)}
                              placeholder="Achievement title"
                              className="mb-2 font-semibold"
                            />
                            <TextArea
                              value={achievement.description}
                              onChange={(e) => handleAchievementChange(index, "description", e.target.value)}
                              placeholder="Achievement description"
                              rows={2}
                              className="mb-2"
                            />
                            <Input
                              type="date"
                              value={achievement.date ? new Date(achievement.date).toISOString().split('T')[0] : ""}
                              onChange={(e) => handleAchievementChange(index, "date", e.target.value)}
                              className="mb-2"
                            />
                            <Input
                              value={achievement.evidenceLink}
                              onChange={(e) => handleAchievementChange(index, "evidenceLink", e.target.value)}
                              placeholder="Evidence URL"
                              prefix={<LinkOutlined />}
                            />
                          </>
                        ) : (
                          <>
                            <h4 className="font-medium text-gray-900">{achievement.title}</h4>
                            {achievement.description && (
                              <p className="text-sm text-gray-600 mt-1">{achievement.description}</p>
                            )}
                            <div className="flex justify-between items-center mt-2">
                              {achievement.date && (
                                <span className="text-xs text-gray-500">
                                  {new Date(achievement.date).toLocaleDateString()}
                                </span>
                              )}
                              {achievement.evidenceLink && (
                                <a 
                                  href={achievement.evidenceLink} 
                                  target="_blank" 
                                  rel="noopener noreferrer"
                                  className="text-blue-600 text-xs font-medium flex items-center gap-1"
                                >
                                  <LinkOutlined /> View evidence
                                </a>
                              )}
                            </div>
                          </>
                        )}
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-gray-500">No achievements added yet.</p>
                )}
                
                {isEditing && (
                  <div className="mt-4 bg-blue-50 p-4 rounded-lg">
                    <h4 className="font-medium mb-2">Add New Achievement</h4>
                    <Input
                      value={newAchievement.title}
                      onChange={(e) => setNewAchievement({...newAchievement, title: e.target.value})}
                      placeholder="Title"
                      className="mb-2"
                    />
                    <TextArea
                      value={newAchievement.description}
                      onChange={(e) => setNewAchievement({...newAchievement, description: e.target.value})}
                      placeholder="Description"
                      rows={2}
                      className="mb-2"
                    />
                    <Input
                      type="date"
                      value={newAchievement.date}
                      onChange={(e) => setNewAchievement({...newAchievement, date: e.target.value})}
                      className="mb-2"
                    />
                    <Input
                      value={newAchievement.evidenceLink}
                      onChange={(e) => setNewAchievement({...newAchievement, evidenceLink: e.target.value})}
                      placeholder="Evidence URL"
                      prefix={<LinkOutlined />}
                      className="mb-2"
                    />
                    <Button 
                      icon={<PlusOutlined />} 
                      onClick={handleAddAchievement}
                      disabled={!newAchievement.title.trim()}
                    >
                      Add Achievement
                    </Button>
                  </div>
                )}
              </div>
            </div>

            {/* Sidebar - 1/3 width */}
            <div className="space-y-6">
              {/* Society Info */}
              <div className="bg-blue-50 p-4 rounded-lg">
                <h3 className="text-sm font-medium text-gray-500 mb-2">SOCIETY</h3>
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-12 h-12 rounded-lg bg-white border border-gray-200 overflow-hidden flex items-center justify-center">
                    {team.societyId?.picture?.url ? (
                      <img
                        src={team.societyId.picture.url}
                        alt={team.societyId.Societyname}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <span className="text-lg text-gray-400 font-bold">
                        {team.societyId?.Societyname?.charAt(0)}
                      </span>
                    )}
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900">{team.societyId?.Societyname}</h4>
                    <p className="text-sm text-gray-600">{team.societyId?.university}</p>
                  </div>
                </div>
                <p className="text-sm text-gray-700 mt-2">
                  {team.societyId?.description || "No society description provided."}
                </p>
                <div className="grid grid-cols-2 gap-2 mt-4 text-sm">
                  <div>
                    <p className="text-gray-500">President</p>
                    <p className="font-medium">{team.societyId?.PresidentName || "N/A"}</p>
                  </div>
                  <div>
                    <p className="text-gray-500">Email</p>
                    <p className="font-medium">{team.societyId?.email || "N/A"}</p>
                  </div>
                </div>
              </div>

              {/* Team Info */}
              <div className="bg-gray-50 p-4 rounded-lg">
                <h3 className="text-sm font-medium text-gray-500 mb-3">TEAM INFO</h3>
                
                <div className="space-y-3">
                  <div>
                    <p className="text-gray-500 text-sm">Category</p>
                    {isEditing ? (
                      <Select
                        value={editedTeam.category}
                        onChange={(value) => handleInputChange("category", value)}
                        className="w-full"
                      >
                        <Option value="technical">Technical</Option>
                        <Option value="cultural">Cultural</Option>
                        <Option value="sports">Sports</Option>
                        <Option value="academic">Academic</Option>
                        <Option value="social">Social</Option>
                        <Option value="other">Other</Option>
                      </Select>
                    ) : (
                      <p className="font-medium capitalize">{editedTeam.category || "Not specified"}</p>
                    )}
                  </div>
                  
                  <div>
                    <p className="text-gray-500 text-sm">Membership</p>
                    {isEditing ? (
                      <Select
                        value={editedTeam.membershipRequirement}
                        onChange={(value) => handleInputChange("membershipRequirement", value)}
                        className="w-full"
                      >
                        <Option value="open">Open to all</Option>
                        <Option value="application">Application required</Option>
                        <Option value="invite-only">Invite only</Option>
                        <Option value="audition">Audition required</Option>
                      </Select>
                    ) : (
                      <p className="font-medium capitalize">
                        {editedTeam.membershipRequirement?.replace("-", " ") || "Open to all"}
                      </p>
                    )}
                  </div>
                  
                  <div>
                    <p className="text-gray-500 text-sm">Contact Email</p>
                    {isEditing ? (
                      <Input
                        value={editedTeam.contactEmail}
                        onChange={(e) => handleInputChange("contactEmail", e.target.value)}
                        type="email"
                        placeholder="team@example.com"
                      />
                    ) : (
                      <p className="font-medium">{editedTeam.contactEmail || "Not specified"}</p>
                    )}
                  </div>
                </div>
                
                {/* Tags */}
                <div className="mt-4">
                  <div className="flex justify-between items-center mb-2">
                    <p className="text-gray-500 text-sm">TAGS</p>
                    {isEditing && (
                      <Button size="small" icon={<PlusOutlined />} onClick={handleAddTag}>
                        Add
                      </Button>
                    )}
                  </div>
                  
                  {isEditing && (
                    <div className="flex gap-2 mb-2">
                      <Input
                        value={newTag}
                        onChange={(e) => setNewTag(e.target.value)}
                        placeholder="Add new tag"
                        onPressEnter={handleAddTag}
                      />
                    </div>
                  )}
                  
                  <div className="flex flex-wrap gap-2">
                    {editedTeam.tags && editedTeam.tags.map((tag, index) => (
                      <span 
                        key={index}
                        className="inline-flex items-center px-2 py-1 rounded-full text-xs bg-blue-100 text-blue-800"
                      >
                        <TagOutlined className="mr-1 text-xs" /> {tag}
                        {isEditing && (
                          <button
                            onClick={() => handleRemoveTag(tag)}
                            className="ml-1 text-blue-600 hover:text-blue-800"
                          >
                            ×
                          </button>
                        )}
                      </span>
                    ))}
                    
                    {(!editedTeam.tags || editedTeam.tags.length === 0) && !isEditing && (
                      <span className="text-gray-500 text-sm">No tags added</span>
                    )}
                  </div>
                </div>
                
                {/* Social Links */}
                <div className="mt-4">
                  <p className="text-gray-500 text-sm mb-2">SOCIAL LINKS</p>
                  <div className="space-y-2">
                    {isEditing ? (
                      <>
                        <Input
                          value={editedTeam.socialLinks?.website}
                          onChange={(e) => handleSocialLinkChange("website", e.target.value)}
                          placeholder="Website URL"
                          prefix={<LinkOutlined />}
                        />
                        <Input
                          value={editedTeam.socialLinks?.facebook}
                          onChange={(e) => handleSocialLinkChange("facebook", e.target.value)}
                          placeholder="Facebook URL"
                          prefix="fb.com/"
                        />
                        <Input
                          value={editedTeam.socialLinks?.instagram}
                          onChange={(e) => handleSocialLinkChange("instagram", e.target.value)}
                          placeholder="Instagram URL"
                          prefix="instagram.com/"
                        />
                        <Input
                          value={editedTeam.socialLinks?.twitter}
                          onChange={(e) => handleSocialLinkChange("twitter", e.target.value)}
                          placeholder="Twitter URL"
                          prefix="twitter.com/"
                        />
                      </>
                    ) : (
                      <div className="flex gap-3">
                        {editedTeam.socialLinks?.website && (
                          <a 
                            href={editedTeam.socialLinks.website} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="text-gray-600 hover:text-blue-600"
                            title="Website"
                          >
                            <LinkOutlined className="text-lg" />
                          </a>
                        )}
                        {editedTeam.socialLinks?.facebook && (
                          <a 
                            href={editedTeam.socialLinks.facebook} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="text-gray-600 hover:text-blue-600"
                            title="Facebook"
                          >
                            <span className="text-lg">f</span>
                          </a>
                        )}
                        {editedTeam.socialLinks?.instagram && (
                          <a 
                            href={editedTeam.socialLinks.instagram} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="text-gray-600 hover:text-blue-600"
                            title="Instagram"
                          >
                            <span className="text-lg">📷</span>
                          </a>
                        )}
                        {editedTeam.socialLinks?.twitter && (
                          <a 
                            href={editedTeam.socialLinks.twitter} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="text-gray-600 hover:text-blue-600"
                            title="Twitter"
                          >
                            <span className="text-lg">🐦</span>
                          </a>
                        )}
                        {!editedTeam.socialLinks?.website && 
                         !editedTeam.socialLinks?.facebook && 
                         !editedTeam.socialLinks?.instagram && 
                         !editedTeam.socialLinks?.twitter && (
                          <span className="text-gray-500 text-sm">No social links added</span>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TeamPage;