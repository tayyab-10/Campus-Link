import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { List, Button, Avatar, Popconfirm, Typography, message } from "antd";
import { getChannelMembers, leaveChannel } from "../../Actions/ChannelMemberActions";

const { Text } = Typography;

const ChannelMemberList = ({ channel, currentUser, isOwnerOrAdmin }) => {
  const dispatch = useDispatch();
  const { members, loading } = useSelector((state) => state.getChannelMember);

  useEffect(() => {
    if (channel?._id && isOwnerOrAdmin) {
      dispatch(getChannelMembers(channel._id));
    }
  }, [channel?._id, isOwnerOrAdmin, dispatch]);

  const handleKick = (userId) => {
    dispatch(leaveChannel(channel._id, userId));
    message.success("Member removed from channel");
    // Optionally, refetch members after kick
    setTimeout(() => dispatch(getChannelMembers(channel._id)), 500);
  };

  if (!isOwnerOrAdmin || !channel?._id) return null;

  return (
    <div className="mb-4">
      <Text strong className="block mb-2">Channel Members</Text>
      <List
        loading={loading}
        dataSource={members}
        renderItem={(member) => (
          <List.Item
            actions={
              member.userId !== currentUser._id && member.memberType !== "admin"
                ? [
                    <Popconfirm
                      title="Remove this member from the channel?"
                      onConfirm={() => handleKick(member.userId)}
                      okText="Yes"
                      cancelText="No"
                    >
                      <Button danger size="small">Kick</Button>
                    </Popconfirm>
                  ]
                : []
            }
          >
            <List.Item.Meta
              avatar={<Avatar src={member.avatar?.url} />}
              title={member.name}
              description={member.memberType}
            />
          </List.Item>
        )}
        locale={{ emptyText: "No members found" }}
      />
    </div>
  );
};

export default ChannelMemberList;
