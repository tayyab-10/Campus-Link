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
      <h1
        className="text-3xl font-semibold text-center lg:block hidden"
        style={{
          padding: "16px 0",
          flexDirection: "column",
          gap: "16px",
        }}
      >
        Channels
      </h1>
      <Menu
        defaultSelectedKeys={["1"]}
        defaultOpenKeys={["sub1"]}
        mode="vertical" // Vertical mode
        style={{padding: "16px", }}
        items={
          groupedChannels &&
          Object.keys(groupedChannels).map((groupType) => {
            return {
              key: groupType,
              label: (
                <>
                  <span
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "8px",
                    }}
                  >
                    <NotificationOutlined style={{ marginRight: 8 }} />
                    <span>
                      {groupType?.[0].toUpperCase() + groupType.slice(1)}
                    </span>
                    {user.role === "admin" && (
                      <PlusOutlined
                        onClick={(e) => {
                          e.stopPropagation(); // Prevent triggering the menu click event
                          setOpenModal(true);
                        }}
                        style={{ marginLeft: 8 }}
                      />
                    )}
                  </span>
                </>
              ),
              children: groupedChannels[groupType].map((channel) => ({
                key: channel._id,
                label: (
                  <>
                    <NotificationOutlined style={{ marginRight: 8 }} />
                    <span>{channel.channelName}</span>
                  </>
                ),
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
