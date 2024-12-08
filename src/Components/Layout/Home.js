import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { clearError, getSocieties, getSocietyMembers } from "../../Actions/societyactions";
import Loader from "../Loader/Loader";
import { message } from "antd";
import SocietyCard from "../Societies/Societycard";

const LandingPage = () => {
  const dispatch = useDispatch();

  const { user } = useSelector((state) => state.User);
  const { loading, error, societies = [] } = useSelector((state) => state.GetSocieties);
  const { filteredMembers: allLeads } = useSelector((state) => state.GetSocietyMembers);

  useEffect(() => {
    if (error) {
      message.error(error);
      dispatch(clearError());
    }
    dispatch(getSocieties(user.university));
  }, [dispatch, user.university, error]);

  useEffect(() => {
    if (societies && societies.length > 0) {
      societies.forEach((society) => {
        dispatch(getSocietyMembers(society._id, "lead"));
      });
    }
  }, [dispatch, societies]);

  const leadsBySociety = React.useMemo(() => {
    const groupedLeads = {};
    allLeads.forEach((lead) => {
      if (!groupedLeads[lead.societyId]) {
        groupedLeads[lead.societyId] = [];
      }
      groupedLeads[lead.societyId].push(lead);
    });
    return groupedLeads;
  }, [allLeads]);


  return (
    <>
      {loading ? (
        <Loader />
      ) : (
        <div className="min-h-screen bg-gray-50 p-6 md:p-12 lg:p-20">
          <div>
            {societies && societies.length > 0 ? (
              societies.map((society) => {
                const leads = leadsBySociety[society._id] || [];
                return (
                  <SocietyCard
                    key={society._id}
                    society={society}
                    formId={society.formId}
                    fetchedLeads={leads}
                  />
                );
              })
            ) : (
              <p>No societies available.</p>
            )}
          </div>
        </div>
      )}
    </>
  );
};

export default LandingPage;
