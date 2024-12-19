// SocietySidebar.js
import React from "react";
import { Avatar, Badge, Tooltip } from "antd";

const SocietySidebar = ({ societies, loading }) => {
  return (
    <div
      style={{
        padding: "16px 0",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
      }}
    >
      {loading ? (
        <p>Loading societies...</p>
      ) : (
        societies?.map((society, index) => (
          <Badge count={society.notifications} key={index}>
            <Tooltip title={society.societyId?.name}>
              <Avatar
                size={64}
                src={society.societyId?.picture}
                style={{ marginBottom: "16px", cursor: "pointer" }}
                className="border-2 border-black"
              />
            </Tooltip>
          </Badge>
        ))
      )}
    </div>
  );
};

export default SocietySidebar;
