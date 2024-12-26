// ChannelSidebar.js
import React from "react";
import ChannelMenu from "../ChannelMenu/ChannelMenu";

const ChannelSidebar = ({
  channels,
  handleSelectedChannel,
  loadingChannels,
  user,
  societyId,
}) => {
  return (
    <div>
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
    </div>
  );
};

export default ChannelSidebar;
