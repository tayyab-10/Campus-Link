// SocietySidebar.js
import React, { useEffect, useState } from "react";
import { Avatar, Badge, List, Tooltip } from "antd";
import { useSocietyMembers } from "../../Hooks/useSocietyMembers";

const SocietySidebar = ({
  societies,
  loading,
  onSelectSociety,
  selectedSociety,
}) => {
  const { getSocietyMembers } = useSocietyMembers();
  const [members, setMembers] = useState([]);
  useEffect(() => {
    if (selectedSociety) {
      const fetchMembers = async () => {
        const resp = await getSocietyMembers(selectedSociety?._id);
        if (resp) {
          setMembers(resp?.members);
        }
      };
      fetchMembers();
    }
  }, [selectedSociety]);
  return (
    <div
      style={{
        padding: "16px 0",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: "16px",
      }}
    >
      {loading ? (
        <p>Loading societies...</p>
      ) : (
        <div
          style={{
            padding: "16px 0",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: "16px",
          }}
        >
          <h1 className="text-3xl font-semibold lg:block hidden">Societies</h1>
          {societies?.map((society, index) => (
            <Badge
              count={society.notifications}
              key={index}
              className="flex flex-col items-center justify-center"
            >
              <Tooltip
                title={
                  members[0]?.societyId === selectedSociety?._id ? (
                    <List
                      itemLayout="horizontal"
                      dataSource={members || []}
                      renderItem={(member) => (
                        <List.Item>
                          <Tooltip title={member?.userId?.name}>
                            <Avatar
                              src={member?.userId?.avatar?.url}
                              size="small"
                            />
                          </Tooltip>
                          <span style={{ marginLeft: "8px" }}>
                            {member.name}
                          </span>
                        </List.Item>
                      )}
                    />
                  ) : (
                    <h4>{society?.societyId?.email}</h4>
                  )
                }
                overlayStyle={{ maxWidth: 200 }}
              >
                <div className="flex items-center flex-col justify-center">
                  <Avatar
                    size={64}
                    src={society.societyId?.picture}
                    style={{ marginBottom: "16px", cursor: "pointer" }}
                    className="border-2 border-black"
                    onClick={() => onSelectSociety(society)}
                  />
                  <h4 className="text-center">{society.societyId?.name}</h4>
                </div>
              </Tooltip>
            </Badge>
          ))}
        </div>
      )}
    </div>
  );
};

export default SocietySidebar;
