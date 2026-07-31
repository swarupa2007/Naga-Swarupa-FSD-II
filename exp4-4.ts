// Main Program

import { Ticket } from "./exp4-3.js";
import type { Passenger } from "./exp4-2.js";

const traveller: Passenger = {
    name: "Rahul",
    age: 21,
    seatType: "Window"
};

const ticket = new Ticket(traveller, 800, 5050);

ticket.printTicket();