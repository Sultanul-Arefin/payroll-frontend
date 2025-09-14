import React, { useEffect, useState } from "react";
import {
  Box,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
  Chip,
  Alert,
} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import Loader from "src/components/Loader";

export default function EFTPRecords() {
  const navigate = useNavigate();
  const accessToken = localStorage.getItem("accessToken");
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Format date to readable format
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: '2-digit'
    });
  };

  // Format amount to currency
  const formatAmount = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(parseFloat(amount));
  };

  // Format tax type for display
  const formatTaxType = (taxType) => {
    return taxType.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
  };

  // Get status chip color
  const getStatusColor = (status) => {
    switch (status.toLowerCase()) {
      case 'completed':
        return 'success';
      case 'pending':
        return 'warning';
      case 'failed':
        return 'error';
      default:
        return 'default';
    }
  };

  // EFTPS report fetch
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const response = await fetch(
          `${process.env.REACT_APP_API_ROOT}/irs/eftps/report`,
          {
            headers: {
              Authorization: `Bearer ${accessToken}`,
            },
          }
        );

        if (response.status === 401) {
          // Handle 401 Unauthorized
          navigate("/sign-in");
        } else {
          const jsonData = await response.json();
          if (jsonData?.data?.payments) {
            setPayments(jsonData.data.payments);
          }
          setLoading(false);
        }
      } catch (error) {
        console.error(error);
        setError('Failed to fetch EFTPS records');
        setLoading(false);
      }
    };

    fetchData();
  }, [accessToken, navigate]);

  if (loading) {
    return <Loader />;
  }

  if (error) {
    return (
      <Box sx={{ p: 3 }}>
        <Alert severity="error">{error}</Alert>
      </Box>
    );
  }

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" component="h1" gutterBottom sx={{ fontWeight: 'bold', mb: 3 }}>
        EFTPS Reports
      </Typography>

      <TableContainer className="shadow rounded">
        <Table sx={{ minWidth: 650 }} aria-label="eftps records table">
          <TableHead className="bg-navy">
            <TableRow>
              <TableCell className="text-white font-semibold">
                ID
              </TableCell>
              <TableCell className="text-white font-semibold">
                Tax Type
              </TableCell>
              <TableCell className="text-white font-semibold">
                Amount
              </TableCell>
              <TableCell className="text-white font-semibold">
                Period
              </TableCell>
              <TableCell className="text-white font-semibold">
                Payment Date
              </TableCell>
              <TableCell className="text-white font-semibold">
                Payment Mode
              </TableCell>
              <TableCell className="text-white font-semibold">
                Confirmation
              </TableCell>
              <TableCell className="text-white font-semibold">
                Status
              </TableCell>
              <TableCell className="text-white font-semibold">
                Created At
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {payments.length === 0 ? (
              <TableRow>
                <TableCell colSpan={9} align="center" className="border-b-2" sx={{ py: 4 }}>
                  <Typography variant="body1" color="textSecondary">
                    No EFTPS reports found
                  </Typography>
                </TableCell>
              </TableRow>
            ) : (
              payments.map((payment, index) => (
                <TableRow
                  key={payment.id}
                  sx={{ 
                    "&:last-child td, &:last-child th": { border: 0 },
                  }}
                >
                  <TableCell
                    component="th"
                    scope="row"
                    className="border-b-2 font-medium"
                  >
                    {payment.id}
                  </TableCell>
                  <TableCell
                    component="th"
                    scope="row"
                    className="border-b-2"
                  >
                    <Typography variant="body2" sx={{ fontWeight: 'medium' }}>
                      {formatTaxType(payment.tax_type)}
                    </Typography>
                  </TableCell>
                  <TableCell className="border-b-2 font-bold text-green-600">
                    {formatAmount(payment.amount)}
                  </TableCell>
                  <TableCell className="border-b-2">
                    {payment.period}
                  </TableCell>
                  <TableCell className="border-b-2">
                    {formatDate(payment.payment_date)}
                  </TableCell>
                  <TableCell className="border-b-2">
                    <Chip 
                      label={payment.payment_mode}
                      size="small"
                      variant="outlined"
                      sx={{ textTransform: 'capitalize' }}
                    />
                  </TableCell>
                  <TableCell className="border-b-2">
                    {payment.confirmation_number}
                  </TableCell>
                  <TableCell className="border-b-2">
                    <Chip
                      label={payment.status}
                      size="small"
                      color={getStatusColor(payment.status)}
                      sx={{ fontWeight: 'medium' }}
                    />
                  </TableCell>
                  <TableCell className="border-b-2" sx={{ color: 'text.secondary' }}>
                    {formatDate(payment.created_at)}
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </TableContainer>

      {payments.length > 0 && (
        <Box sx={{ mt: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Typography variant="body2" color="textSecondary">
            Showing {payments.length} report{payments.length !== 1 ? 's' : ''}
          </Typography>
        </Box>
      )}
    </Box>
  );
}