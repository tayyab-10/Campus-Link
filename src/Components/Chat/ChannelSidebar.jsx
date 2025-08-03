// ChannelSidebar.js
import React, { useState, useEffect } from "react";
import { Button, Input } from "antd";
import { PlusOutlined, SearchOutlined } from "@ant-design/icons";
import ChannelMenu from "../ChannelMenu/ChannelMenu";
import { useChannel } from "../../Hooks/useChannel";
import ReusableModal from "../ReusableModal/ReusableModal";
import { channelInputs } from "../../Constants/ChannelConstants";

const ChannelSidebar = ({
  channels = [],
  onChannelSelect,
  loadingChannels,
  user,
  societyId,
  userSocieties
}) => {
  const { addChannel } = useChannel({ societyId });
  const [openModal, setOpenModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [filteredChannels, setFilteredChannels] = useState(channels);


  useEffect(() => {
    if (searchQuery.trim() === "") {
      setFilteredChannels(channels);
    } else {
      setFilteredChannels(
        channels.filter((channel) =>
          channel.channelName.toLowerCase().includes(searchQuery.toLowerCase())
        )
      );
    }
  }, [searchQuery, channels]);

  const canCreateChannel = () => {
  if (!societyId) return false;

  const currentUserSociety = userSocieties?.find(
    (soc) => soc.societyId._id === societyId
  );

  console.log("Checked societyId:", societyId);
  console.log("Matched userSociety:", currentUserSociety);

  return currentUserSociety?.role !== "member";
};

  return (
    <div className="h-full flex flex-col">
      <div className="p-3 border-b">
        <Input
          placeholder="Search channels..."
          prefix={<SearchOutlined />}
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          allowClear
        />
      </div>

      <div className="flex-1 overflow-auto">
        {loadingChannels ? (
          <div className="p-4 text-center">Loading...</div>
        ) : (
          <ChannelMenu
            channels={filteredChannels}
            onChannelSelect={onChannelSelect}
            user={user}
          />
        )}
      </div>
     {canCreateChannel() && (
  <div className="p-3 border-t text-black">
    <Button
      type="primary"
      icon={<PlusOutlined />}
      block
      onClick={() => setOpenModal(true)}
    >
      New Channel
    </Button>
  </div>
)}

      <ReusableModal
        inputs={channelInputs}
        open={openModal}
        setOpen={setOpenModal}
        formTitle="Create Channel"
        buttonText="Create"
        onSubmit={addChannel}
      />
    </div>
  );
};

export default ChannelSidebar;
