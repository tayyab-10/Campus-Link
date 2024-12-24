import React, { useEffect, useState } from "react";
import { Button, Menu } from "antd";
import {
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  NotificationOutlined,
  PlusOutlined,
} from "@ant-design/icons";
import ReusableModal from "../ReusableModal/ReusableModal";
import { channelInputs } from "../../Constants/ChannelConstants";
import { useChannel } from "../../Hooks/useChannel";

const ChannelMenu = ({
  channels,
  handleSelectedChannel,
  user,
  societyId,
  setChannels,
}) => {
  const [openModal, setOpenModal] = useState(false);
  const { addChannel } = useChannel({ societyId });
  const [groupedChannels, setGroupedChannels] = useState({});

  // Group channels by type
  useEffect(() => {
    console.log(channels);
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

  const [collapsed, setCollapsed] = useState(true);
  return (
    <div>
      <Menu
        defaultSelectedKeys={["1"]}
        defaultOpenKeys={["sub1"]}
        mode="inline"
        inlineCollapsed={collapsed}
        
        items={
          groupedChannels &&
          Object.keys(groupedChannels).map((groupType) => {
            return {
              key: groupType,
              label: (
                <div className="flex gap-2 items-center">
                  <h1>{groupType[0].toUpperCase() + groupType.slice(1)}</h1>
                  {user.role === "admin" && (
                    <PlusOutlined
                      onClick={() => {
                        setOpenModal(true);
                      }}
                      style={{ marginLeft: 8 }}
                    />
                  )}
                </div>
              ),
              icon: <NotificationOutlined />,
              children: groupedChannels[groupType].map((channel) => ({
                key: channel._id,
                label: channel.channelName,
                icon: <NotificationOutlined />,
              })),
            };
          })
        }
        onClick={(item) => handleSelectedChannel(item)}
      />
      {openModal && (
        <ReusableModal
          inputs={channelInputs}
          open={openModal}
          setOpen={setOpenModal}
          formTitle="Create Channel"
          buttonText="Create"
          onSubmit={addChannel}
        />
      )}
    </div>
  );
};

export default ChannelMenu;
