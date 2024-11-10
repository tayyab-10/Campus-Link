import React from 'react';

const EventList = ({ events, societies }) => {
  return (
    <div className="w-full bg-gray-50 rounded-lg p-4">
      <h3 className="text-xl font-semibold mb-4">UPCOMING EVENTS</h3>
      <div className="w-full pr-2 bg-gray-100 rounded-lg p-4 mr-3">
        <h4 className="text-lg font-medium mb-4 text-gray-400">Events</h4>
        <ul className="list-none mb-4">
          {events.map((event, index) => {
            // Find the society with matching societyId in the nested structure
            const society = societies.find(s => s.societyId._id === event.societyId);
            const societyName = society ? society.societyId.name : "Unknown Society";

            return (
              <div key={index} className="border bg-white rounded-lg mt-2 p-3">
                <li className="text-lg font-semibold mb-1">{event.name}</li>
                <li className="text-gray-600 mb-1">
                  {new Date(event.dateOfEvent).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                  })}
                </li>
                <li className="text-sm text-gray-500 mb-2">Type: {event.eventType}</li>
                <li className="text-sm text-gray-500">Society Name: {societyName}</li>
              </div>
            );
          })}
        </ul>
      </div>
    </div>
  );
};

export default EventList;
