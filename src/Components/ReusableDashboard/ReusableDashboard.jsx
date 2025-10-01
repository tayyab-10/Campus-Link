const DashboardWrapper = ({
  TopComponent,
  MiddleComponent,
  BottomComponent,
}) => {
  return (
    <div className="flex-1 p-6 space-y-6 min-h-screen">
      <h1 className="text-3xl font-semibold mb-4">Overview</h1>
      {/* Top Component Section */}
      {TopComponent && <TopComponent />}

      {/* Middle Component Section */}
      {MiddleComponent && <MiddleComponent />}

      {/* Bottom Component Section */}
      {BottomComponent && <BottomComponent />}
    </div>
  );
};

export default DashboardWrapper;
