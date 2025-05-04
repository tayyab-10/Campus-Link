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
  Menu,
  MenuItem,
  Pagination,
  useMediaQuery,
  useTheme
} from '@mui/material';
import {
  Search,
  FilterList,
  Refresh,
  Warning,
  Info,
  Error,
  Security
} from '@mui/icons-material';
import { format } from 'date-fns';

const SecurityLogs = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const [logs, setLogs] = useState([]);
  const [filteredLogs, setFilteredLogs] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [anchorEl, setAnchorEl] = useState(null);
  const [severityFilter, setSeverityFilter] = useState('all');
  const [page, setPage] = useState(1);
  const rowsPerPage = 10;

  // Mock data - replace with actual API call
  useEffect(() => {
    // In a real app, you would fetch this from your backend API
    const fetchLogs = async () => {
      try {
        // const response = await fetch('/api/security-logs');
        // const data = await response.json();
        
        // Mock data for demonstration
        const mockLogs = [
          {
            id: 1,
            timestamp: new Date('2023-05-15T10:30:00Z'),
            userId: 'user123',
            message: 'Multiple failed login attempts',
            severity: 'high'
          },
          {
            id: 2,
            timestamp: new Date('2023-05-15T11:15:00Z'),
            userId: 'admin456',
            message: 'Unauthorized access attempt to admin panel',
            severity: 'critical'
          },
          {
            id: 3,
            timestamp: new Date('2023-05-15T12:00:00Z'),
            userId: null,
            message: 'Guest user attempted to access member-only area',
            severity: 'medium'
          },
          {
            id: 4,
            timestamp: new Date('2023-05-15T13:45:00Z'),
            userId: 'user789',
            message: 'Password changed successfully',
            severity: 'info'
          },
          {
            id: 5,
            timestamp: new Date('2023-05-15T14:30:00Z'),
            userId: 'user123',
            message: 'Suspicious file upload detected',
            severity: 'high'
          },
          {
            id: 6,
            timestamp: new Date('2023-05-16T09:15:00Z'),
            userId: 'admin456',
            message: 'System configuration changed',
            severity: 'medium'
          },
          {
            id: 7,
            timestamp: new Date('2023-05-16T10:00:00Z'),
            userId: null,
            message: 'Brute force attack detected from IP 192.168.1.100',
            severity: 'critical'
          },
          {
            id: 8,
            timestamp: new Date('2023-05-16T11:30:00Z'),
            userId: 'user789',
            message: 'User profile updated',
            severity: 'info'
          },
          {
            id: 9,
            timestamp: new Date('2023-05-16T14:15:00Z'),
            userId: 'user123',
            message: 'Unusual login location detected',
            severity: 'medium'
          },
          {
            id: 10,
            timestamp: new Date('2023-05-17T08:45:00Z'),
            userId: 'admin456',
            message: 'Database backup initiated',
            severity: 'info'
          },
          {
            id: 11,
            timestamp: new Date('2023-05-17T10:30:00Z'),
            userId: 'user789',
            message: 'Failed attempt to escalate privileges',
            severity: 'high'
          },
          {
            id: 12,
            timestamp: new Date('2023-05-17T13:00:00Z'),
            userId: null,
            message: 'Potential XSS attack detected in form submission',
            severity: 'critical'
          }
        ];
        
        setLogs(mockLogs);
        setFilteredLogs(mockLogs);
      } catch (error) {
        console.error('Error fetching security logs:', error);
      }
    };
    
    fetchLogs();
  }, []);

  // Filter logs based on search term and severity
  useEffect(() => {
    let result = logs;
    
    if (searchTerm) {
      result = result.filter(log => 
        log.message.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (log.userId && log.userId.toLowerCase().includes(searchTerm.toLowerCase()))
      );
    }
    
    if (severityFilter !== 'all') {
      result = result.filter(log => log.severity === severityFilter);
    }
    
    setFilteredLogs(result);
    setPage(1); // Reset to first page when filters change
  }, [searchTerm, severityFilter, logs]);

  const handleFilterClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleFilterClose = () => {
    setAnchorEl(null);
  };

  const handleSeveritySelect = (severity) => {
    setSeverityFilter(severity);
    handleFilterClose();
  };

  const handleRefresh = () => {
    // In a real app, this would refetch logs from the server
    console.log('Refreshing logs...');
  };

  const handlePageChange = (event, value) => {
    setPage(value);
  };

  const getSeverityIcon = (severity) => {
    switch (severity) {
      case 'critical':
        return <Error color="error" />;
      case 'high':
        return <Warning color="warning" />;
      case 'medium':
        return <Info color="info" />;
      case 'info':
        return <Info color="primary" />;
      default:
        return <Security color="action" />;
    }
  };

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'critical':
        return 'error';
      case 'high':
        return 'warning';
      case 'medium':
        return 'info';
      case 'info':
        return 'primary';
      default:
        return 'default';
    }
  };

  // Calculate pagination
  const count = Math.ceil(filteredLogs.length / rowsPerPage);
  const paginatedLogs = filteredLogs.slice(
    (page - 1) * rowsPerPage,
    page * rowsPerPage
  );

  return (
    <Box sx={{ p: isMobile ? 1 : 3 }}>
      <Typography variant="h4" gutterBottom sx={{ mb: 3, fontWeight: 600 }}>
        Security Logs
      </Typography>
      
      <Paper sx={{ p: 2, mb: 3, borderRadius: 2 }}>
        <Box sx={{ 
          display: 'flex', 
          flexDirection: isMobile ? 'column' : 'row',
          alignItems: isMobile ? 'stretch' : 'center',
          gap: isMobile ? 2 : 0,
          justifyContent: 'space-between'
        }}>
          <TextField
            size="small"
            placeholder="Search logs..."
            variant="outlined"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <Search />
                </InputAdornment>
              ),
              sx: { 
                width: isMobile ? '100%' : 350,
                backgroundColor: theme.palette.background.paper
              }
            }}
          />
          
          <Box sx={{ display: 'flex', gap: 1 }}>
            <IconButton
              aria-label="filter"
              onClick={handleFilterClick}
              color={severityFilter !== 'all' ? 'primary' : 'default'}
              sx={{ 
                border: severityFilter !== 'all' ? `1px solid ${theme.palette.primary.main}` : '1px solid rgba(0, 0, 0, 0.23)',
                borderRadius: 1
              }}
            >
              <FilterList />
            </IconButton>
            
            <IconButton
              aria-label="refresh"
              onClick={handleRefresh}
              sx={{ 
                border: '1px solid rgba(0, 0, 0, 0.23)',
                borderRadius: 1
              }}
            >
              <Refresh />
            </IconButton>
          </Box>
        </Box>
        
        <Menu
          anchorEl={anchorEl}
          open={Boolean(anchorEl)}
          onClose={handleFilterClose}
        >
          <MenuItem onClick={() => handleSeveritySelect('all')}>
            All Severities
          </MenuItem>
          <MenuItem onClick={() => handleSeveritySelect('critical')}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <Error color="error" /> Critical
            </Box>
          </MenuItem>
          <MenuItem onClick={() => handleSeveritySelect('high')}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <Warning color="warning" /> High
            </Box>
          </MenuItem>
          <MenuItem onClick={() => handleSeveritySelect('medium')}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <Info color="info" /> Medium
            </Box>
          </MenuItem>
          <MenuItem onClick={() => handleSeveritySelect('info')}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <Info color="primary" /> Info
            </Box>
          </MenuItem>
        </Menu>
      </Paper>
      
      <Paper sx={{ borderRadius: 2, overflow: 'hidden' }}>
        <TableContainer>
          <Table>
            <TableHead sx={{ backgroundColor: theme.palette.grey[100] }}>
              <TableRow>
                <TableCell width="120px">Severity</TableCell>
                <TableCell>Timestamp</TableCell>
                {!isMobile && <TableCell>User</TableCell>}
                <TableCell>Message</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {paginatedLogs.length > 0 ? (
                paginatedLogs.map((log) => (
                  <TableRow key={log.id} hover>
                    <TableCell>
                      <Chip
                        icon={getSeverityIcon(log.severity)}
                        label={log.severity.charAt(0).toUpperCase() + log.severity.slice(1)}
                        color={getSeverityColor(log.severity)}
                        variant="outlined"
                        size="small"
                      />
                    </TableCell>
                    <TableCell>
                      {format(new Date(log.timestamp), 'MMM d, yyyy HH:mm')}
                    </TableCell>
                    {!isMobile && (
                      <TableCell>
                        {log.userId || 'Guest'}
                      </TableCell>
                    )}
                    <TableCell sx={{ 
                      color: log.severity === 'critical' ? 
                        theme.palette.error.main : 
                        'inherit'
                    }}>
                      {log.message}
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={isMobile ? 3 : 4} align="center" sx={{ py: 4 }}>
                    <Typography color="textSecondary">
                      No logs found matching your criteria
                    </Typography>
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>
      
      {count > 1 && (
        <Box sx={{ display: 'flex', justifyContent: 'center', mt: 3 }}>
          <Pagination
            count={count}
            page={page}
            onChange={handlePageChange}
            color="primary"
            shape="rounded"
          />
        </Box>
      )}
    </Box>
  );
};

export default SecurityLogs;