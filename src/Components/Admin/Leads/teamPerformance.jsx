import { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Card, Avatar, Progress, Select, DatePicker, Table, Tag, Grid, Space, Dropdown, Button } from "antd";
import { 
  CheckCircleOutlined, 
  ClockCircleOutlined, 
  ExclamationCircleOutlined,
  StarOutlined,
  TeamOutlined,
  BarChartOutlined,
  FilterOutlined,
  DownOutlined
} from "@ant-design/icons";
import moment from "moment";
import { GetMembersOfTeam, getMembersofTeambyId } from "../../../Actions/TeamActions";
import { GetTeamTasks } from "../../../Actions/TaskActions";
import { getAvailableTeamId } from "../../../Utils/societyStorage";
import { Line, Pie } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, ArcElement, Tooltip, Legend } from 'chart.js';

const { useBreakpoint } = Grid;
const { Option } = Select;
const { RangePicker } = DatePicker;

const TeamPerformance = () => {
  const [timeRange, setTimeRange] = useState([moment().subtract(1, 'month'), moment()]);
  const [selectedMember, setSelectedMember] = useState(null);
  const dispatch = useDispatch();

  const { teamMembers, loading, error: teamMembersError } = useSelector((state) => state.getTeamMembers);
  const { teamTasks, error: teamTasksError } = useSelector((state) => state.GetTeamTasks);
  const { user, error: userError } = useSelector((state) => state.User);
  // Error handling for all error slices
  useEffect(() => {
    if (teamMembersError) {
      const errorMessage = typeof teamMembersError === "string" ? teamMembersError : teamMembersError.message || "Something went wrong (team members)";
      window.message?.error ? window.message.error(errorMessage) : alert(errorMessage);
    }
  }, [teamMembersError]);

  useEffect(() => {
    if (teamTasksError) {
      const errorMessage = typeof teamTasksError === "string" ? teamTasksError : teamTasksError.message || "Something went wrong (team tasks)";
      window.message?.error ? window.message.error(errorMessage) : alert(errorMessage);
    }
  }, [teamTasksError]);

  useEffect(() => {
    if (userError) {
      const errorMessage = typeof userError === "string" ? userError : userError.message || "Something went wrong (user)";
      window.message?.error ? window.message.error(errorMessage) : alert(errorMessage);
    }
  }, [userError]);
  const teamId = getAvailableTeamId();
  const screens = useBreakpoint();
  const isMobile = !screens.md;
  
  useEffect(() => {
    if (user?._id && teamId) {
      dispatch(getMembersofTeambyId(teamId));
      dispatch(GetTeamTasks(teamId));
    }
  }, [teamId, user?._id, dispatch]);

  // Analytics calculations
  const getMemberStats = (memberId) => {
    const memberTasks = teamTasks?.filter(task => 
      task.assignedMembers.some(m => m._id === memberId)
    ) || [];

    return {
      total: memberTasks.length,
      completed: memberTasks.filter(t => t.status === 'completed').length,
      pending: memberTasks.filter(t => t.status === 'pending').length,
      inProgress: memberTasks.filter(t => t.status === 'in progress').length,
      overdue: memberTasks.filter(t => 
        t.deadline && moment(t.deadline).isBefore(moment()) && t.status !== 'completed'
      ).length,
      points: memberTasks.filter(t => t.status === 'completed').length * 10,
      highPriority: memberTasks.filter(t => t.priority === 'high').length,
    };
  };

  const getActivityLevel = (points) => {
    if (points >= 50) return 'Highly Active';
    if (points >= 30) return 'Active';
    if (points >= 10) return 'Moderate';
    return 'Low';
  };

  // Responsive columns configuration
  const columns = isMobile
    ? [
        {
          title: 'Member',
          dataIndex: 'name',
          key: 'name',
          render: (text, record) => (
            <div className="flex items-center">
              <Avatar src={record.avatar} size="small" className="mr-2">
                {record?.name?.charAt(0)}
              </Avatar>
              <div>
                <div className="font-medium text-sm">{text}</div>
                <div className="text-gray-500 text-xs">{record.role}</div>
              </div>
            </div>
          ),
        },
        {
          title: 'Stats',
          key: 'stats',
          render: (_, record) => (
            <Space direction="vertical" size={2}>
              <Progress 
                percent={record.completionRate} 
                size="small"
                strokeWidth={8}
                status={record.completionRate >= 80 ? 'success' : record.completionRate >= 50 ? 'normal' : 'exception'} 
                style={{ width: 80 }}
                showInfo={!isMobile}
              />
              <div className="flex items-center text-xs">
                <StarOutlined className="text-yellow-500 mr-1" />
                <span className="font-medium">{record.points}</span>
              </div>
              <div className="flex flex-wrap gap-1 mt-1">
                <Tag icon={<CheckCircleOutlined />} color="success" className="m-0 text-xs">
                  {record.completed}
                </Tag>
                <Tag icon={<ClockCircleOutlined />} color="processing" className="m-0 text-xs">
                  {record.inProgress}
                </Tag>
              </div>
            </Space>
          ),
        },
      ]
    : [
        {
          title: 'Member',
          dataIndex: 'name',
          key: 'name',
          render: (text, record) => (
            <div className="flex items-center">
              <Avatar src={record.avatar} size="large" className="mr-3">
                {record.name.charAt(0)}
              </Avatar>
              <div>
                <div className="font-medium">{text}</div>
                <div className="text-gray-500 text-sm">{record.role}</div>
              </div>
            </div>
          ),
        },
        {
          title: 'Completion Rate',
          dataIndex: 'completionRate',
          key: 'completionRate',
          render: (rate) => (
            <Progress 
              percent={rate} 
              status={rate >= 80 ? 'success' : rate >= 50 ? 'normal' : 'exception'} 
              strokeWidth={12}
            />
          ),
        },
        {
          title: 'Tasks',
          key: 'tasks',
          render: (_, record) => (
            <div className="flex space-x-2">
              <Tag icon={<CheckCircleOutlined />} color="success">
                {record.completed}
              </Tag>
              <Tag icon={<ClockCircleOutlined />} color="processing">
                {record.inProgress}
              </Tag>
              <Tag icon={<ExclamationCircleOutlined />} color="warning">
                {record.pending}
              </Tag>
              {record.overdue > 0 && (
                <Tag icon={<ExclamationCircleOutlined />} color="error">
                  {record.overdue}
                </Tag>
              )}
            </div>
          ),
        },
        {
          title: 'Points',
          dataIndex: 'points',
          key: 'points',
          render: (points) => (
            <div className="flex items-center">
              <StarOutlined className="text-yellow-500 mr-1" />
              <span className="font-medium">{points}</span>
            </div>
          ),
        },
        {
          title: 'Activity',
          dataIndex: 'activity',
          key: 'activity',
          render: (activity) => {
            let color = '';
            if (activity === 'Highly Active') color = 'green';
            else if (activity === 'Active') color = 'blue';
            else if (activity === 'Moderate') color = 'orange';
            else color = 'red';
            
            return <Tag color={color}>{activity}</Tag>;
          },
        },
      ];

  const data = teamMembers
    ?.filter(member => member.role !== 'lead')
    .map(member => {
      const stats = getMemberStats(member.user?._id);
      const completionRate = stats.total > 0 
        ? Math.round((stats.completed / stats.total) * 100) 
        : 0;
      
      return {
        key: member.user?._id,
        name: member.user?.name,
        avatar: member.user?.avatar?.url,
        role: member.role,
        ...stats,
        completionRate,
        activity: getActivityLevel(stats.points),
      };
    });

  // Summary statistics
  const summaryStats = data?.reduce((acc, member) => ({
    totalTasks: acc.totalTasks + member.total,
    totalCompleted: acc.totalCompleted + member.completed,
    totalPoints: acc.totalPoints + member.points,
    highPriorityTasks: acc.highPriorityTasks + member.highPriority,
    overdueTasks: acc.overdueTasks + member.overdue,
  }), { 
    totalTasks: 0, 
    totalCompleted: 0, 
    totalPoints: 0,
    highPriorityTasks: 0,
    overdueTasks: 0,
  });

  const overallCompletionRate = summaryStats?.totalTasks > 0
    ? Math.round((summaryStats.totalCompleted / summaryStats.totalTasks) * 100)
    : 0;

  // Chart Data
  const completionRateTrendData = {
    labels: data?.map(member => member.name),
    datasets: [
      {
        label: 'Completion Rate (%)',
        data: data?.map(member => member.completionRate),
        fill: false,
        borderColor: '#3b82f6',
        backgroundColor: '#3b82f6',
        tension: 0.4,
      },
    ],
  };

  const pointsDistributionData = {
    labels: data?.map(member => member.name),
    datasets: [
      {
        label: 'Points',
        data: data?.map(member => member.points),
        backgroundColor: [
          '#3b82f6', '#10b981', '#f59e42', '#ef4444', '#a78bfa', '#f472b6', '#facc15',
        ],
      },
    ],
  };

  // Filter dropdown for mobile
  const filterMenu = (
    <div className="p-3 bg-white rounded shadow-lg">
      <div className="mb-3">
        <p className="text-sm font-medium mb-1">Date Range</p>
        <RangePicker 
          value={timeRange}
          onChange={setTimeRange}
          size="small"
          className="w-full"
        />
      </div>
      <div>
        <p className="text-sm font-medium mb-1">Filter by member</p>
        <Select
          placeholder="Select member"
          allowClear
          size="small"
          className="w-full"
          onChange={setSelectedMember}
        >
          {teamMembers?.map(member => (
            <Option key={member.user?._id} value={member.user?._id}>
              {member.user?.name}
            </Option>
          ))}
        </Select>
      </div>
    </div>
  );

  return (
    <div className="p-4 md:p-6 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
          <h1 className="text-xl md:text-2xl font-bold text-gray-800 flex items-center">
            <BarChartOutlined className="mr-2 md:mr-3 text-blue-600" />
            Team Performance
          </h1>
          
          {isMobile ? (
            <Dropdown overlay={filterMenu} trigger={['click']}>
              <Button size="small" icon={<FilterOutlined />}>
                Filters <DownOutlined />
              </Button>
            </Dropdown>
          ) : (
            <div className="flex flex-col md:flex-row gap-2 md:gap-4 w-full md:w-auto">
              <RangePicker 
                value={timeRange}
                onChange={setTimeRange}
                className="w-full md:w-64"
                size={isMobile ? 'small' : 'middle'}
              />
              <Select
                placeholder="Filter by member"
                allowClear
                style={{ width: isMobile ? '100%' : 200 }}
                size={isMobile ? 'small' : 'middle'}
                onChange={setSelectedMember}
              >
                {teamMembers?.map(member => (
                  <Option key={member.user?._id} value={member.user?._id}>
                    {member.user?.name}
                  </Option>
                ))}
              </Select>
            </div>
          )}
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-6 mb-6">
          <Card className="shadow-sm" bodyStyle={{ padding: isMobile ? '12px' : '24px' }}>
            <div className="flex items-center">
              <div className={`p-2 md:p-3 rounded-full bg-blue-100 text-blue-600 mr-3 ${isMobile ? 'text-lg' : 'text-xl'}`}>
                <TeamOutlined />
              </div>
              <div>
                <p className="text-gray-500 text-xs md:text-sm">Team Members</p>
                <p className={`${isMobile ? 'text-lg' : 'text-2xl'} font-bold`}>{data?.length || 0}</p>
              </div>
            </div>
          </Card>
          
          <Card className="shadow-sm" bodyStyle={{ padding: isMobile ? '12px' : '24px' }}>
            <div className="flex items-center">
              <div className={`p-2 md:p-3 rounded-full bg-green-100 text-green-600 mr-3 ${isMobile ? 'text-lg' : 'text-xl'}`}>
                <CheckCircleOutlined />
              </div>
              <div>
                <p className="text-gray-500 text-xs md:text-sm">Completion Rate</p>
                <p className={`${isMobile ? 'text-lg' : 'text-2xl'} font-bold`}>{overallCompletionRate}%</p>
              </div>
            </div>
          </Card>
          
          <Card className="shadow-sm" bodyStyle={{ padding: isMobile ? '12px' : '24px' }}>
            <div className="flex items-center">
              <div className={`p-2 md:p-3 rounded-full bg-yellow-100 text-yellow-600 mr-3 ${isMobile ? 'text-lg' : 'text-xl'}`}>
                <StarOutlined />
              </div>
              <div>
                <p className="text-gray-500 text-xs md:text-sm">Total Points</p>
                <p className={`${isMobile ? 'text-lg' : 'text-2xl'} font-bold`}>{summaryStats?.totalPoints || 0}</p>
              </div>
            </div>
          </Card>
          
          <Card className="shadow-sm" bodyStyle={{ padding: isMobile ? '12px' : '24px' }}>
            <div className="flex items-center">
              <div className={`p-2 md:p-3 rounded-full bg-red-100 text-red-600 mr-3 ${isMobile ? 'text-lg' : 'text-xl'}`}>
                <ExclamationCircleOutlined />
              </div>
              <div>
                <p className="text-gray-500 text-xs md:text-sm">Overdue Tasks</p>
                <p className={`${isMobile ? 'text-lg' : 'text-2xl'} font-bold`}>{summaryStats?.overdueTasks || 0}</p>
              </div>
            </div>
          </Card>
        </div>

        {/* Performance Table */}
        <Card 
          title="Member Performance" 
          className="shadow-sm"
          loading={loading}
          bodyStyle={{ padding: isMobile ? '8px' : '16px 24px' }}
        >
          <div className="overflow-x-auto">
            <Table
              columns={columns}
              dataSource={selectedMember 
                ? data.filter(m => m.key === selectedMember) 
                : data
              }
              pagination={{ 
                pageSize: isMobile ? 5 : 10, 
                showSizeChanger: false, 
                simple: isMobile,
                size: isMobile ? 'small' : 'default'
              }}
              scroll={{ x: true }}
              size={isMobile ? 'small' : 'middle'}
              className="responsive-table"
              expandable={{
                expandedRowRender: record => (
                  <div className={isMobile ? "p-2 bg-gray-50 rounded" : "p-4 bg-gray-50 rounded"}>
                    <h4 className={isMobile ? "font-medium mb-2 text-sm" : "font-medium mb-3"}>Detailed Stats</h4>
                    <div className={isMobile ? "grid grid-cols-2 gap-2" : "grid grid-cols-2 md:grid-cols-4 gap-4"}>
                      <div className="border p-2 md:p-3 rounded">
                        <p className="text-gray-500 text-xs md:text-sm">High Priority Tasks</p>
                        <p className="text-sm md:text-xl font-bold">{record.highPriority}</p>
                      </div>
                      <div className="border p-2 md:p-3 rounded">
                        <p className="text-gray-500 text-xs md:text-sm">Avg Completion Time</p>
                        <p className="text-sm md:text-xl font-bold">-</p>
                      </div>
                      <div className="border p-2 md:p-3 rounded">
                        <p className="text-gray-500 text-xs md:text-sm">Last Active</p>
                        <p className="text-sm md:text-xl font-bold">-</p>
                      </div>
                      <div className="border p-2 md:p-3 rounded">
                        <p className="text-gray-500 text-xs md:text-sm">Productivity Trend</p>
                        <p className="text-sm md:text-xl font-bold">↑ 12%</p>
                      </div>
                    </div>
                  </div>
                ),
                expandIconColumnIndex: isMobile ? -1 : undefined,
                columnWidth: isMobile ? 40 : undefined
              }}
            />
          </div>
        </Card>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6 mt-4 md:mt-6">
          <Card 
            title="Completion Rate Trend" 
            className="shadow-sm"
            bodyStyle={{ padding: isMobile ? '12px' : '24px' }}
          >
            <div className="h-64 flex items-center justify-center">
              <Line 
                data={completionRateTrendData} 
                options={{ 
                  responsive: true, 
                  maintainAspectRatio: false,
                  plugins: { legend: { display: false } },
                  scales: {
                    x: {
                      ticks: {
                        font: {
                          size: isMobile ? 10 : 12
                        }
                      }
                    },
                    y: {
                      ticks: {
                        font: {
                          size: isMobile ? 10 : 12
                        }
                      }
                    }
                  }
                }} 
              />
            </div>
          </Card>
          <Card 
            title="Points Distribution" 
            className="shadow-sm"
            bodyStyle={{ padding: isMobile ? '12px' : '24px' }}
          >
            <div className="h-64 flex items-center justify-center">
              <Pie 
                data={pointsDistributionData} 
                options={{ 
                  responsive: true,
                  maintainAspectRatio: false,
                  plugins: {
                    legend: {
                      position: isMobile ? 'bottom' : 'right',
                      labels: {
                        font: {
                          size: isMobile ? 10 : 12
                        }
                      }
                    }
                  }
                }} 
              />
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default TeamPerformance;