// ChannelMenu.js
import React, { useEffect, useState } from "react";
import { Menu, Badge, Modal } from "antd";
import {
  NotificationOutlined,
  LockOutlined,
  UnlockOutlined,
} from "@ant-design/icons";
import { useSelector } from "react-redux";

const ChannelMenu = ({
  channels,
  onChannelSelect,
  user,
}) => {
  const [groupedChannels, setGroupedChannels] = useState({});
  const [selectedChannel, setSelectedChannel] = useState(null);
  const [joinModalVisible, setJoinModalVisible] = useState(false);
  const { loading: joining } = useSelector((state) => state.channelJoin);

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

  const handleJoinConfirm = () => {
    setJoinModalVisible(false);
    onChannelSelect(selectedChannel, false);
  };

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
                <>
                  {channel.isPrivate ? (
                    <LockOutlined style={{ marginRight: 8 }} />
                  ) : (
                    <UnlockOutlined style={{ marginRight: 8 }} />
                  )}
                  <span>{channel.channelName}</span>
                  {channel.unreadCount > 0 && (
                    <Badge
                      count={channel.unreadCount}
                      style={{ backgroundColor: '#1890ff', marginLeft: 8 }}
                    />
                  )}
                </>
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
        visible={joinModalVisible}
        onOk={handleJoinConfirm}
        onCancel={() => setJoinModalVisible(false)}
        confirmLoading={joining}
      >
        {selectedChannel?.isPrivate ? (
          <p>Request to join private channel: {selectedChannel.channelName}</p>
        ) : (
          <p>Are you sure you want to join {selectedChannel?.channelName}?</p>
        )}
      </Modal>
    </div>
  );
};

export default ChannelMenu;