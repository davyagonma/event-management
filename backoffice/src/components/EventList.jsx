import React, { useEffect, useState } from "react";
import EventService from "../services/EventService";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Typography,
} from "@mui/material";

const EventList = () => {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    EventService.getEvents().then((response) => {
      setEvents(response.data);
    });
  }, []);

  return (
    <>
      <Typography variant="h5" gutterBottom>
        Event List
      </Typography>
      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Title</TableCell>
              <TableCell>Description</TableCell>
              <TableCell>Start Date</TableCell>
              <TableCell>End Date</TableCell>
              <TableCell>Tickets Sold</TableCell>
              <TableCell>Buyers</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {events.map((event) => (
              <TableRow key={event.id}>
                <TableCell>{event.title}</TableCell>
                <TableCell>{event.description}</TableCell>
                <TableCell>
                  {new Date(event.startAt).toLocaleDateString()}
                </TableCell>
                <TableCell>
                  {new Date(event.endAt).toLocaleDateString()}
                </TableCell>
                <TableCell>
                  {event.orders.reduce(
                    (acc, order) => acc + (order.items ? order.items.length : 0),
                    0
                  )}
                </TableCell>
                <TableCell>
                  <ul>
                    {event.orders.map((order) => (
                      <li key={order.id}>{order.user.email}</li>
                    ))}
                  </ul>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </>
  );
};

export default EventList;
