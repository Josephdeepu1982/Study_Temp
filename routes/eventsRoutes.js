//add a route to create a new event, edit an event, delete an event, get all events, get a single event
import express from "express";
import { createEvent, editEvent, deleteEvent, getEvents, getEvent } from "../controllers/eventsController.js";

const router = express.Router();

router.post("/", createEvent);
router.put("/:eventId", editEvent);
router.delete("/:eventId", deleteEvent);
router.get("/", getEvents);
router.get("/:eventId", getEvent);

export default router;