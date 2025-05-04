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
  useTheme
} from '@mui/material';
import {
  Search,
  Refresh,
  Warning,
  Error,
  Info,
  Security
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
  const rowsPerPage = 10;

  const fetchLogs = async () => {
    try {
      const { data } = await axios.get('https://campus-link-hbro.onrender.com/api/admin/security-logs', {
        headers: { Authorization: `Bearer ${user.token}` }
      });
      setLogs(data.logs);
      setFilteredLogs(data.logs);
    } catch (error) {
      console.error('Error fetching security logs:', error);
    }
  };

  useEffect(() => {
    if (user && user.role === 'admin') {
      fetchLogs();
    }
  }, [user]);

  useEffect(() => {
    let result = logs.filter(log => 
      log.message.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (log.user && log.user.toLowerCase().includes(searchTerm.toLowerCase()))
    );
    setFilteredLogs(result);
    setPage(1);
  }, [searchTerm, logs]);

  const getSeverityIcon = (severity) => {
    switch (severity) {
      case 'high': return <Error color="error" />;
      case 'medium': return <Warning color="warning" />;
      default: return <Info color="info" />;
    }
  };

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'high': return 'error';
      case 'medium': return 'warning';
      default: return 'info';
    }
  };

  return (
    <Box sx={{ p: isMobile ? 1 : 3 }}>
      <Typography variant="h4" gutterBottom sx={{ fontWeight: 600, mb: 3 }}>
        Security Monitor
      </Typography>

      <Paper sx={{ p: 2, mb: 3, borderRadius: 2 }}>
        <Box display="flex" alignItems="center" gap={2}>
          <TextField
            size="small"
            placeholder="Search logs..."
            variant="outlined"
            fullWidth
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
          <IconButton onClick={fetchLogs}>
            <Refresh />
          </IconButton>
        </Box>
      </Paper>

      <Paper sx={{ borderRadius: 2, overflow: 'hidden' }}>
        <TableContainer>
          <Table>
            <TableHead sx={{ bgcolor: 'background.default' }}>
              <TableRow>
                <TableCell width="120px">Severity</TableCell>
                <TableCell>Time</TableCell>
                {!isMobile && <TableCell>User</TableCell>}
                <TableCell>Event</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {filteredLogs
                .slice((page - 1) * rowsPerPage, page * rowsPerPage)
                .map((log, index) => (
                  <TableRow key={index} hover>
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
                      {formatDistanceToNow(log.timestamp)} ago
                    </TableCell>
                    {!isMobile && (
                      <TableCell>
                        {log.user || 'Guest'}
                      </TableCell>
                    )}
                    <TableCell>
                      {log.message}
                    </TableCell>
                  </TableRow>
                ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>

      <Box display="flex" justifyContent="center" mt={3}>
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