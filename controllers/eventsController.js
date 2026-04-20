// add a function to create a new event, edit an event, delete an event, get all events, get a single event
import {
  getEvent as getEventById,
  getEvents as getAllEvents,
} from "../models/eventModel.js";

/**
 * Creates a new event after validating required fields.
 * Ensures title, description, address, and dates are present and non-blank.
 * Dates must be valid ISO date strings.
 */
async function createEvent(req, res) {
  const { title, description, address, startDate, endDate } = req.body;

  // Helper function to check for non-empty, non-blank strings
  function isNonBlankString(value) {
    return typeof value === "string" && value.trim().length > 0;
  }

  // Validate required fields
  if (
    !isNonBlankString(title) ||
    !isNonBlankString(description) ||
    !isNonBlankString(address) ||
    !isNonBlankString(startDate) ||
    !isNonBlankString(endDate)
  ) {
    return res.status(400).json({
      message: "Title, description, address, startDate, and endDate are required and cannot be empty.",
    });
  }

  // Validate date formats
  const validStart = !isNaN(Date.parse(startDate));
  const validEnd = !isNaN(Date.parse(endDate));
  if (!validStart || !validEnd) {
    return res.status(400).json({
      message: "startDate and endDate must be valid date strings.",
    });
  }

  // The rest of event creation logic should be implemented here.

  return res.status(501).json({ message: "Create event not implemented yet." });
}

async function editEvent(req, res) {
  return res.status(501).json({ message: "Edit event not implemented yet." });
}

async function deleteEvent(req, res) {
  return res.status(501).json({ message: "Delete event not implemented yet." });
}

/**
 * Fetches a single event by id.
 * Returns 404 when the event does not exist in the current scaffold.
 */
async function getEvent(req, res) {
  try {
    const { eventId } = req.params;
    const event = await getEventById(eventId);

    if (!event) {
      return res.status(404).json({ message: "Event not found." });
    }

    return res.status(200).json(event);
  } catch (error) {
    return res.status(500).json({ message: "Failed to fetch event." });
  }
}

async function getEvents(req, res) {
  try {
    const events = await getAllEvents();
    return res.status(200).json(events);
  } catch (error) {
    return res.status(500).json({ message: "Failed to fetch events." });
  }
}

export { createEvent, editEvent, deleteEvent, getEvent, getEvents };