// ChannelMenu.js
import React, { useEffect, useState } from "react";
import { Menu, Badge, Modal, List, Button, Space, Avatar, Typography, Tooltip } from "antd";
import {
  NotificationOutlined,
  LockOutlined,
  UnlockOutlined,
  CheckOutlined, 
  CloseOutlined, 
  UserOutlined,
  UserAddOutlined,
  TeamOutlined,
  DeleteOutlined
} from "@ant-design/icons";
import { useSelector, useDispatch } from "react-redux";
import { getSelectedSociety } from "../../Utils/societyStorage";
import { 
  approveJoinRequest, 
  getChannelJoinRequests, 
  getUserStatusInChannel, 
  joinChannel, 
  rejectJoinRequest, 
  sendChannelJoinRequest,
  getChannelMembers,
  removeMemberFromChannel
} from "../../Actions/ChannelMemberActions";

const ChannelMenu = ({ channels, onChannelSelect, user, userStatus }) => {
  const [groupedChannels, setGroupedChannels] = useState({});
  const [selectedChannel, setSelectedChannel] = useState(null);
  const [joinModalVisible, setJoinModalVisible] = useState(false);
  const [requestsModalVisible, setRequestsModalVisible] = useState(false);
  const [membersModalVisible, setMembersModalVisible] = useState(false);
  const [selectedChannelRequests, setSelectedChannelRequests] = useState(null);
  const [selectedChannelMembers, setSelectedChannelMembers] = useState(null);
  const [channelMembers, setChannelMembers] = useState([]);
  const dispatch = useDispatch();
  
  const { loading: joining, error: joinError, channel } = useSelector((state) => state.channelJoin);
  const { channelMember } = useSelector((state) => state.getChannelMember);
  const { loading: joinReqLoading, error: joinReqError, joinRequests } = useSelector((state) => state.channelJoinRequest || {});
  const { loading: membersLoading, members } = useSelector((state) => state.getChannelMember || {});

  // Track admin status for each channel: { [channelId]: true/false }
  const [adminStatusMap, setAdminStatusMap] = useState({});

  // Get societies from Redux (assume GetSocieties reducer)
  const { societies } = useSelector((state) => state.GetSocieties || {});
  const SocietyId = getSelectedSociety();
  const userSociety = societies?.find(soc => soc.societyId?._id === SocietyId);
  const userSocietyRole = userSociety?.role?.toLowerCase();

  useEffect(() => {
    if (channels?.length > 0 && user?._id) {
      channels.forEach(channel => {
        dispatch(getUserStatusInChannel(channel._id, user._id));
      });
    }
  }, [channels, user?._id, dispatch]);

  // When channelMember updates, update adminStatusMap
  useEffect(() => {
    if (channelMember && channelMember.channelId) {
      setAdminStatusMap(prev => ({
        ...prev,
        [channelMember.channelId]: channelMember.memberType === 'admin'
      }));
    }
  }, [channelMember]);

  // When members are fetched, update local state
  useEffect(() => {
    if (members && selectedChannelMembers) {
      setChannelMembers(members);
    }
  }, [members, selectedChannelMembers]);

  useEffect(() => {
    const newGroupedChannels = channels?.reduce((groups, channel) => {
      const { channelType } = channel;
      if (!groups[channelType]) {
        groups[channelType] = [];
      }
      groups[channelType].push(channel);
      return groups;
    }, {});
    setGroupedChannels(newGroupedChannels);
  }, [channels]);

  const handleChannelClick = (channel) => {
    const isAnnouncement =
      channel.channelType?.toLowerCase().includes("announcements") ||
      channel.channelName?.toLowerCase().includes("announcements");
    
    // Always allow selecting and viewing announcement channel
    if (isAnnouncement) {
      setSelectedChannel(channel);
      if (typeof onChannelSelect === "function") {
        onChannelSelect(channel, true);
      }
      return;
    }
    
    setSelectedChannel(channel);
    const isMember = channel.members?.includes(user._id);
    if (isMember) {
      if (typeof onChannelSelect === "function") {
        onChannelSelect(channel, true);
      }
    } else if (!isMember) {
      // Use society role for access check
      if (userSocietyRole === "lead" && channel.isPrivate) {
        return;
      } else {
        setJoinModalVisible(true);
      }
    }
  };

  const handleJoinConfirm = async () => {
    if (!selectedChannel) return;
    if (selectedChannel.isPrivate) {
      dispatch(sendChannelJoinRequest(selectedChannel._id, user._id));
    } else {
      dispatch(joinChannel(selectedChannel._id, user._id));
    }
    setJoinModalVisible(false);
  };

  const handleRequestsClick = async (channel, e) => {
    e.stopPropagation();
    setSelectedChannelRequests(channel);
    dispatch(getChannelJoinRequests(channel._id));
    setRequestsModalVisible(true);
  };

  const handleMembersClick = async (channel, e) => {
    e.stopPropagation();
    setSelectedChannelMembers(channel);
    dispatch(getChannelMembers(channel._id));
    setMembersModalVisible(true);
  };

  const handleRemoveMember = async (memberId) => {
    if (selectedChannelMembers && window.confirm("Are you sure you want to remove this member?")) {
      dispatch(removeMemberFromChannel(selectedChannelMembers._id, memberId)).then(() => {
        // Refresh members list after removal
        dispatch(getChannelMembers(selectedChannelMembers._id));
      });
    }
  };

  const handleApproveRequest = async (requestId) => {
    dispatch(approveJoinRequest(requestId)).then(() => {
      dispatch(getChannelJoinRequests(selectedChannelRequests._id));
    });
  };

  const handleRejectRequest = async (requestId) => {
    dispatch(rejectJoinRequest(requestId)).then(() => {
      dispatch(getChannelJoinRequests(selectedChannelRequests._id));
    });
  };

  useEffect(() => {
    if (channel && selectedChannel && channel._id === selectedChannel._id) {
      onChannelSelect(selectedChannel, true);
    }
  }, [channel, selectedChannel, onChannelSelect]);

  return (
    <div>
      <Menu
        mode="vertical"
        style={{ padding: "16px" }}
        items={
          groupedChannels &&
          Object.keys(groupedChannels).map((groupType) => ({
            key: groupType,
            label: (
              <span style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <NotificationOutlined style={{ marginRight: 8 }} />
                <span>{groupType?.[0].toUpperCase() + groupType.slice(1)}</span>
              </span>
            ),
            children: groupedChannels[groupType].map((channel) => ({
              key: channel._id,
              label: (
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "100%" }}>
                  <div style={{ display: "flex", alignItems: "center", flex: 1 }}>
                    {channel.isPrivate ? (
                      <LockOutlined style={{ marginRight: 8 }} />
                    ) : (
                      <UnlockOutlined style={{ marginRight: 8 }} />
                    )}
                    <span style={{ flex: 1 }}>{channel.channelName}</span>
                  </div>
                  <Space>
                    {/* Show members icon if user is admin of this channel */}
                    {adminStatusMap[channel._id] && (
                      <Tooltip title="Manage Members">
                        <TeamOutlined 
                          style={{ color: '#1890ff', cursor: 'pointer', marginLeft: 4 }}
                          onClick={(e) => handleMembersClick(channel, e)}
                        />
                      </Tooltip>
                    )}
                    
                    {/* Show join requests badge if there are pending requests and user is admin */}
                    {(channel.joinRequestCount > 0 && adminStatusMap[channel._id]) && (
                      <Badge
                        count={channel.joinRequestCount}
                        style={{ backgroundColor: '#ff4d4f', cursor: 'pointer' }}
                        onClick={(e) => handleRequestsClick(channel, e)}
                        title="Join Requests"
                      >
                        <UserAddOutlined style={{ color: '#ff4d4f', marginLeft: 4 }} />
                      </Badge>
                    )}
                  </Space>
                </div>
              ),
            })),
          }))
        }
        onClick={({ key }) => {
          const channel = channels.find(c => c._id === key);
          if (channel) {
            handleChannelClick(channel);
          }
        }}
      />

      <Modal
        title={selectedChannel?.isPrivate ? "Request to Join" : "Join Channel"}
        open={joinModalVisible}
        onOk={handleJoinConfirm}
        onCancel={() => setJoinModalVisible(false)}
        confirmLoading={selectedChannel?.isPrivate ? joinReqLoading : joining}
      >
        {selectedChannel?.isPrivate ? (
          <>
            <p>Request to join private channel: {selectedChannel.channelName}</p>
            {joinReqError && <p style={{ color: 'red' }}>{joinReqError}</p>}
          </>
        ) : (
          <>
            <p>Are you sure you want to join {selectedChannel?.channelName}?</p>
            {joinError && <p style={{ color: 'red' }}>{joinError}</p>}
          </>
        )}
      </Modal>

      {/* Join Requests Modal */}
      <Modal
        title={`Join Requests - ${selectedChannelRequests?.channelName}`}
        open={requestsModalVisible}
        onCancel={() => setRequestsModalVisible(false)}
        footer={null}
        width={500}
      >
        <List
          loading={joinReqLoading}
          dataSource={joinRequests?.filter(request => request.channel === selectedChannelRequests?._id) || []}
          renderItem={(request) => (
            <List.Item
              actions={[
                <Button
                  icon={<CheckOutlined />}
                  type="primary"
                  size="small"
                  onClick={() => handleApproveRequest(request._id)}
                  loading={joinReqLoading}
                >
                  Approve
                </Button>,
                <Button
                  icon={<CloseOutlined />}
                  danger
                  size="small"
                  onClick={() => handleRejectRequest(request._id)}
                  loading={joinReqLoading}
                >
                  Reject
                </Button>
              ]}
            >
              <List.Item.Meta
                avatar={
                  <Avatar
                    src={request.user?.avatar?.url}
                    icon={!request.user?.avatar?.url && <UserOutlined />}
                  />
                }
                title={
                  <div>
                    <div>{request.user?.name || 'Unknown User'}</div>
                    <Typography.Text type="secondary" style={{ fontSize: 12 }}>
                      {request.user?.email}
                    </Typography.Text>
                  </div>
                }
                description={`Requested on ${new Date(request.createdAt || request.RequestedAt).toLocaleDateString()}`}
              />
            </List.Item>
          )}
          locale={{ emptyText: "No pending join requests" }}
        />
      </Modal>

      {/* Channel Members Modal */}
      <Modal
        title={`Channel Members - ${selectedChannelMembers?.channelName}`}
        open={membersModalVisible}
        onCancel={() => setMembersModalVisible(false)}
        footer={null}
        width={500}
      >
        <List
          loading={membersLoading}
          dataSource={channelMembers}
          renderItem={(member) => (
            <List.Item
              actions={
                adminStatusMap[selectedChannelMembers?._id] && member._id !== user._id ? [
                  <Tooltip title="Remove Member">
                    <Button
                      icon={<DeleteOutlined />}
                      danger
                      size="small"
                      onClick={() => handleRemoveMember(member.userId._id)}
                    />
                  </Tooltip>
                ] : []
              }
            >
              <List.Item.Meta
                avatar={
                  <Avatar
                    src={member.userId.avatar?.url}
                    icon={!member.userId.avatar?.url && <UserOutlined />}
                  />
                }
                title={
                  <div>
                    <div>{member.userId.name || 'Unknown User'}</div>
                    <Typography.Text type="secondary" style={{ fontSize: 12 }}>
                      {member.userId.email}
                    </Typography.Text>
                  </div>
                }
                description={member.userId._id === user._id ? "You" : `Member since ${new Date(member.joinedAt || member.createdAt).toLocaleDateString()}`}
              />
            </List.Item>
          )}
          locale={{ emptyText: "No members found" }}
        />
      </Modal>
    </div>
  );
};

export default ChannelMenu;