const EventList = ({ events, societies, onEventClick }) => {
  return (
    <div className="bg-gray-100 w-full rounded-lg p-4 sm:p-6">
      <ul className="list-none mb-4 space-y-6">
        {events.map((event, index) => {
          const society = societies.find(s => s.societyId?._id === event.societyId);
          const societyName = society ? society.societyId.name : "Unknown Society";

          let eventDate;
          if (event.dateOfEvent) {
            eventDate = new Date(event.dateOfEvent);
          } else if (event.date && event.time) {
            eventDate = new Date(event.date);
            const [hours, minutes] = event.time.split(":");
            eventDate.setHours(hours, minutes);
          }

          if (isNaN(eventDate.getTime())) {
            return (
              <div
                key={index}
                className="border bg-white rounded-lg p-4 flex items-center space-x-6 shadow-md"
              >
                <p className="text-gray-500">Invalid event date</p>
              </div>
            );
          }

          const day = eventDate.getDate();
          const month = eventDate.toLocaleString("en-US", { month: "long" });
          const year = eventDate.getFullYear();
          const weekDay = eventDate.toLocaleString("en-US", { weekday: "short" });

          return (
            <div
              key={index}
              className="border bg-white rounded-lg p-4 w-40 sm:w-auto flex flex-col sm:flex-row sm:items-center sm:space-x-6 shadow-md cursor-pointer hover:shadow-lg"
              onClick={() => onEventClick(event)}
            >
              <div className="flex flex-col items-center bg-gray-200 rounded-lg w-full sm:w-24 h-28 shadow-sm p-2">
                <div className="text-xs font-medium text-gray-600 mt-2">{month}</div>
                <div className="text-2xl font-bold text-blue-600">{day}</div>
                <div className="text-xs font-medium text-gray-600">{weekDay}</div>
                <div className="text-xs font-medium text-gray-600 mb-2">{year}</div>
              </div>
              <div className="mt-4 sm:mt-0">
                <h5 className="text-lg font-semibold text-gray-800 mb-1">{event.name}</h5>
                <p className="text-gray-600 mb-1">
                  {eventDate.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}
                </p>
                <p className="text-sm text-gray-500 mb-1">Type: {event.eventType}</p>
                <p className="text-sm text-gray-500">Society: {societyName}</p>
              </div>
            </div>
          );
        })}
      </ul>
    </div>
  );
};

export default EventList;
