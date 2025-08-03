const EventList = ({ events, societies, onEventClick }) => {
  return (
    <div className="bg-gray-100 w-full rounded-lg p-2 sm:p-6">
      <ul className="list-none mb-4 space-y-3 sm:space-y-6">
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
                className="border bg-white rounded-lg p-3 flex items-center justify-center shadow-sm"
              >
                <p className="text-gray-500 text-sm">Invalid event date</p>
              </div>
            );
          }

          const day = eventDate.getDate();
          const month = eventDate.toLocaleString("en-US", { month: "short" }); // Changed to short for mobile
          const year = eventDate.getFullYear();
          const weekDay = eventDate.toLocaleString("en-US", { weekday: "short" });

          return (
            <div
              key={index}
              className="border bg-white rounded-lg p-3 flex flex-col sm:flex-row sm:items-center gap-3 shadow-sm hover:shadow-md transition-all cursor-pointer"
              onClick={() => onEventClick(event)}
            >
              {/* Date Box - Compact on mobile */}
              <div className="flex items-center justify-between sm:flex-col bg-gray-100 rounded-lg w-full sm:w-20 h-14 sm:h-28 p-2">
                {/* Mobile: Day, Month, Weekday; Desktop: stacked */}
                <span className="flex sm:hidden items-center justify-between w-full">
                  <span className="flex items-center gap-1">
                    <span className="text-xl font-bold text-blue-600">{day}</span>
                    <span className="text-lg ml-2 font-medium text-gray-600">{month}</span>
                    <span className="text-lg ml-2 font-medium text-gray-600">{year}</span>
                  </span>
                  <span className="ml-auto px-2 py-1 rounded-lg bg-blue-100 text-blue-700 text-xs font-semibold shadow-sm border border-blue-200">
                    {weekDay}
                  </span>
                </span>
                {/* Desktop: stacked */}
                <>
                  <div className="hidden sm:block text-lg font-medium text-gray-600 sm:mt-1">{month}</div>
                  <div className="hidden sm:block text-2xl font-bold text-blue-600">{day}</div>
                  <div className="hidden sm:block text-xs font-medium text-gray-600">{weekDay}</div>
                  <div className="hidden sm:block text-xs font-medium text-gray-600 sm:mb-2">{year}</div>
                </>
              </div>

              {/* Event Details */}
              <div className="flex-1 min-w-0"> {/* min-w-0 prevents overflow */}
                <h5 className="text-sm sm:text-base font-semibold text-gray-800 line-clamp-1">{event.name}</h5>
                <p className="text-xs text-gray-600 mt-1">
                  {eventDate.toLocaleDateString("en-US", { 
                    month: "short", 
                    day: "numeric", 
                    year: "numeric" 
                  })}
                </p>
                <div className="flex flex-wrap gap-x-3 mt-1">
                  <p className="text-xs text-gray-500">Type: {event.eventType}</p>
                  <p className="text-xs text-gray-500">Society: {societyName}</p>
                </div>
              </div>
            </div>
          );
        })}
      </ul>
    </div>
  );
};
export default EventList;
