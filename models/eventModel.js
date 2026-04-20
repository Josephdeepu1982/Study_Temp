const events = [];

/**
 * Returns all in-memory events for the current placeholder scaffold.
 */
async function getEvents() {
  return events;
}

/**
 * Returns a single event by numeric id when present.
 */
async function getEvent(eventId) {
  const numericEventId = Number(eventId);

  return events.find((event) => event.id === numericEventId) ?? null;
}

/**
 * Placeholder create implementation until persistence is added.
 */
async function createEvent() {
  throw new Error("Event creation is not implemented yet.");
}

/**
 * Placeholder edit implementation until persistence is added.
 */
async function editEvent() {
  throw new Error("Event editing is not implemented yet.");
}

/**
 * Placeholder delete implementation until persistence is added.
 */
async function deleteEvent() {
  throw new Error("Event deletion is not implemented yet.");
}

export { createEvent, editEvent, deleteEvent, getEvent, getEvents };
