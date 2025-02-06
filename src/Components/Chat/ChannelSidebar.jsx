// ChannelSidebar.js
import React, { useState } from "react";
import ChannelMenu from "../ChannelMenu/ChannelMenu";
import { Button } from "antd";
import { PlusOutlined } from "@ant-design/icons";
import { useChannel } from "../../Hooks/useChannel";
import ReusableModal from "../ReusableModal/ReusableModal";
import { channelInputs } from "../../Constants/ChannelConstants";

const ChannelSidebar = ({
  channels,
  handleSelectedChannel,
  loadingChannels,
  user,
  societyId,
}) => {
  const { addChannel } = useChannel({ societyId });
  const [openModal, setOpenModal] = useState(false);

  return (
    <div style={{ position: "relative", height: "100%" }}>
      {loadingChannels ? (
        <p>Loading Channels...</p>
      ) : (
        <ChannelMenu
          channels={channels}
          handleSelectedChannel={handleSelectedChannel}
          user={user}
          societyId={societyId}
        />
      )}
      {!loadingChannels && channels.length <= 0 && (
        <Button
          type="primary"
          shape="circle"
          icon={<PlusOutlined />}
          size="large"
          onClick={() => setOpenModal(true)} // Fixed here
          style={{
            position: "absolute",
            bottom: "16px",
            right: "16px",
            boxShadow: "0 4px 8px rgba(0, 0, 0, 0.2)",
          }}
        />
      )}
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

export default ChannelSidebar;
