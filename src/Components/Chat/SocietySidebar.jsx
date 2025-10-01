import React, { useEffect, useState } from "react";
import { Avatar, List, Badge, Tooltip, Typography } from "antd";
import { useSocietyMembers } from "../../Hooks/useSocietyMembers";

const { Text } = Typography;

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
        if (resp && Array.isArray(resp.members)) setMembers(resp.members);
        else setMembers([]);
      };
      fetchMembers();
    } else {
      setMembers([]);
    }
  }, [selectedSociety]);

  return (
    <div className="p-4 h-full overflow-auto">
      <h3 className="font-semibold mb-4">Your Societies</h3>

      {loading ? (
        <div className="text-center">Loading...</div>
      ) : (
        <List
          dataSource={societies}
          renderItem={(society) => (
            <List.Item
              className={`p-2 rounded-lg cursor-pointer ${
                selectedSociety?._id === society.societyId?._id
                  ? "bg-blue-50"
                  : ""
              }`}
              onClick={() => {
                onSelectSociety(society);
              }}
            >
              <Badge count={society.notifications} offset={[-10, 10]}>
                <div className="flex items-center gap-3">
                  <Avatar
                    size={48}
                    src={society.societyId?.picture?.url}
                    className="border-2 border-blue-200"
                  />
                  <div>
                    <Text strong className="block">
                      {society.societyId?.Societyname}
                    </Text>
                    <Text type="secondary" className="text-xs">
                      {members.length} members
                    </Text>
                  </div>
                </div>
              </Badge>
            </List.Item>
          )}
        />
      )}
    </div>
  );
};

export default SocietySidebar;
