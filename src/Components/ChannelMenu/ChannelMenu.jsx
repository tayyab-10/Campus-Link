  
// ChannelMenu.js
import React, { useEffect, useState } from "react";
import { Menu, Badge, Modal, List, Button, Space } from "antd";
import {
  NotificationOutlined,
  LockOutlined,
  UnlockOutlined,
  UserAddOutlined,
  CloseOutlined,
  CheckOutlined,
} from "@ant-design/icons";
import { useSelector, useDispatch } from "react-redux";
import { 
  approveJoinRequest, 
  getChannelJoinRequests, 
  getUserStatusInChannel, 
  joinChannel, 
  rejectJoinRequest, 
  sendChannelJoinRequest,
} from "../../Actions/ChannelMemberActions";

const ChannelMenu = ({
  channels,
  onChannelSelect,
  user,
  userStatus
}) => {
  const [groupedChannels, setGroupedChannels] = useState({});
  const [selectedChannel, setSelectedChannel] = useState(null);
  const [joinModalVisible, setJoinModalVisible] = useState(false);
  const [requestsModalVisible, setRequestsModalVisible] = useState(false);
  const [selectedChannelRequests, setSelectedChannelRequests] = useState(null);
  const dispatch = useDispatch();
  
  const { loading: joining, error: joinError, channel } = useSelector((state) => state.channelJoin);
  const { channelMember } = useSelector((state) => state.getChannelMember);
  const { loading: joinReqLoading, error: joinReqError, joinRequests } = useSelector((state) => state.channelJoinRequest || {});


  // Track admin status for each channel: { [channelId]: true/false }
  const [adminStatusMap, setAdminStatusMap] = useState({});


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
    setSelectedChannel(channel);
    const isMember = channel.members?.includes(user._id);
    
    if (isMember) {
      onChannelSelect(channel, true);
    } else {
      setJoinModalVisible(true);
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

  // You must have an action to fetch channels, e.g., getChannels(societyId)
  // Replace 'getChannels' and 'societyId' with your actual action/prop
  const handleApproveRequest = async (requestId) => {
    dispatch(approveJoinRequest(requestId)).then(() => {
      dispatch(getChannelJoinRequests(selectedChannelRequests._id));
      // Refresh channels to update badge
      if (typeof window.getChannels === 'function') {
        window.getChannels(); // If you have a global or context fetch
      }
      // Or dispatch(getChannels(societyId)) if you have it in props/context
    });
  };

  const handleRejectRequest = async (requestId) => {
    dispatch(rejectJoinRequest(requestId)).then(() => {
      dispatch(getChannelJoinRequests(selectedChannelRequests._id));
      // Refresh channels to update badge
      if (typeof window.getChannels === 'function') {
        window.getChannels();
      }
      // Or dispatch(getChannels(societyId)) if you have it in props/context
    });
  };

  // Use joinRequestCount from backend (now included in each channel)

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
                    {/* Only show badge if user is admin of this channel (from channelMember/adminStatusMap) */}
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
          if (channel) handleChannelClick(channel);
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
                title={request.user?.name || request.user?.email || 'Unknown User'}
                description={`Requested on ${new Date(request.createdAt).toLocaleDateString()}`}
              />
            </List.Item>
          )}
          locale={{ emptyText: "No pending join requests" }}
        />
      </Modal>
    </div>
  );
};

export default ChannelMenu;