import React, { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  InputAdornment,
  Chip,
  IconButton,
  Pagination,
  useMediaQuery,
  useTheme,
  LinearProgress,
  MenuItem,
  Select,
  FormControl,
  Grid,
  Card,
  CardContent
} from '@mui/material';
import {
  Search,
  Refresh,
  Warning,
  Error,
  Info,
  Security,
  FilterList
} from '@mui/icons-material';
import axios from 'axios';
import { formatDistanceToNow } from 'date-fns';
import { useSelector } from 'react-redux';

const SecurityLogs = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const { user } = useSelector(state => state.User);
  const [logs, setLogs] = useState([]);
  const [filteredLogs, setFilteredLogs] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [severityFilter, setSeverityFilter] = useState('all');
  const [stats, setStats] = useState(null);
  const rowsPerPage = 10;

  const fetchLogs = async () => {
    setLoading(true);
    try {
      const [logsRes, statsRes] = await Promise.all([
        axios.get('https://campus-link-hbro.onrender.com/api/admin/security-logs', {
          headers: { Authorization: `Bearer ${user.token}` },
          params: {
            page,
            limit: rowsPerPage,
            search: searchTerm,
            severity: severityFilter !== 'all' ? severityFilter : undefined
          }
        }),
        axios.get('https://campus-link-hbro.onrender.com/api/admin/security-logs/stats', {
          headers: { Authorization: `Bearer ${user.token}` }
        })
      ]);

      setLogs(logsRes.data.logs);
      setFilteredLogs(logsRes.data.logs);
      setStats(statsRes.data.stats);
    } catch (error) {
      console.error('Error fetching security data:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user && user.role === 'creator') {
      fetchLogs();
    }
  }, [user, page, searchTerm, severityFilter]);

  const getSeverityIcon = (severity) => {
    switch (severity) {
      case 'critical': return <Error color="error" />;
      case 'high': return <Warning color="error" />;
      case 'medium': return <Warning color="warning" />;
      default: return <Info color="info" />;
    }
  };

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'critical': return 'error';
      case 'high': return 'error';
      case 'medium': return 'warning';
      default: return 'info';
    }
  };

  const handleSeverityChange = (event) => {
    setSeverityFilter(event.target.value);
    setPage(1);
  };

  return (
    <Box sx={{ p: isMobile ? 1 : 3 }}>
      <Typography variant="h4" gutterBottom sx={{ fontWeight: 600, mb: 3 }}>
        Security Dashboard
      </Typography>

      {/* Stats Overview */}
      {stats && (
        <Grid container spacing={3} sx={{ mb: 3 }}>
          <Grid item xs={12} sm={6} md={3}>
            <Card>
              <CardContent>
                <Typography color="text.secondary">Total Events</Typography>
                <Typography variant="h4">
                  {stats.severityStats.reduce((acc, curr) => acc + curr.count, 0)}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <Card>
              <CardContent>
                <Typography color="text.secondary">Critical Events</Typography>
                <Typography variant="h4" color="error.main">
                  {stats.severityStats.find(s => s._id === 'critical')?.count || 0}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <Card>
              <CardContent>
                <Typography color="text.secondary">Failed Logins</Typography>
                <Typography variant="h4">
                  {stats.eventStats.find(e => e._id === 'login_failure')?.count || 0}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <Card>
              <CardContent>
                <Typography color="text.secondary">Suspicious IPs</Typography>
                <Typography variant="h4">
                  {stats.suspiciousIPs.length}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      )}

      <Paper sx={{ p: 2, mb: 3, borderRadius: 2 }}>
        <Box display="flex" alignItems="center" gap={2} flexWrap="wrap">
          <TextField
            size="small"
            placeholder="Search logs..."
            variant="outlined"
            sx={{ flex: 1, minWidth: 200 }}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <Search />
                </InputAdornment>
              )
            }}
          />
          
          <FormControl size="small" sx={{ minWidth: 120 }}>
            <Select
              value={severityFilter}
              onChange={handleSeverityChange}
              startAdornment={
                <InputAdornment position="start">
                  <FilterList fontSize="small" />
                </InputAdornment>
              }
            >
              <MenuItem value="all">All Severity</MenuItem>
              <MenuItem value="critical">Critical</MenuItem>
              <MenuItem value="high">High</MenuItem>
              <MenuItem value="medium">Medium</MenuItem>
              <MenuItem value="low">Low</MenuItem>
            </Select>
          </FormControl>
          
          <IconButton onClick={fetchLogs} disabled={loading}>
            <Refresh />
          </IconButton>
        </Box>
      </Paper>

      {loading && <LinearProgress />}

      <Paper sx={{ borderRadius: 2, overflow: 'hidden' }}>
        <TableContainer>
          <Table>
            <TableHead sx={{ bgcolor: 'background.default' }}>
              <TableRow>
                <TableCell width="120px">Severity</TableCell>
                <TableCell>Time</TableCell>
                {!isMobile && <TableCell>User</TableCell>}
                {!isMobile && <TableCell>IP Address</TableCell>}
                <TableCell>Event</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {filteredLogs.length > 0 ? (
                filteredLogs.map((log) => (
                  <TableRow key={log._id} hover>
                    <TableCell>
                      <Chip
                        icon={getSeverityIcon(log.severity)}
                        label={log.severity}
                        color={getSeverityColor(log.severity)}
                        variant="outlined"
                        size="small"
                      />
                    </TableCell>
                    <TableCell>
                      {formatDistanceToNow(new Date(log.timestamp))} ago
                    </TableCell>
                    {!isMobile && (
                      <TableCell>
                        {log.username || log.email || 'Guest'}
                      </TableCell>
                    )}
                    {!isMobile && (
                      <TableCell>
                        {log.ipAddress}
                      </TableCell>
                    )}
                    <TableCell>
                      {log.description}
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={isMobile ? 3 : 5} align="center" sx={{ py: 4 }}>
                    <Typography color="text.secondary">
                      {loading ? 'Loading logs...' : 'No logs found matching your criteria'}
                    </Typography>
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>

      <Box display="flex" justifyContent="space-between" alignItems="center" mt={3}>
        <Typography variant="body2" color="text.secondary">
          Showing {(page - 1) * rowsPerPage + 1} to {Math.min(page * rowsPerPage, filteredLogs.length)} of {filteredLogs.length} entries
        </Typography>
        <Pagination
          count={Math.ceil(filteredLogs.length / rowsPerPage)}
          page={page}
          onChange={(e, value) => setPage(value)}
          color="primary"
          shape="rounded"
        />
      </Box>
    </Box>
  );
};

export default SecurityLogs;