// Ticket Logic
import { GST_RATE, SERVICE_CHARGE } from "./exp4-1.js";
export class Ticket {
    passenger;
    baseFare;
    busNumber;
    constructor(passenger, baseFare, busNumber) {
        this.passenger = passenger;
        this.baseFare = baseFare;
        this.busNumber = busNumber;
    }
    calculateFare() {
        const gst = this.baseFare * GST_RATE;
        return this.baseFare + gst + SERVICE_CHARGE;
    }
    printTicket() {
        console.log("------ Bus Ticket ------");
        console.log("Passenger : " + this.passenger.name);
        console.log("Age       : " + this.passenger.age);
        if (this.passenger.seatType) {
            console.log("Seat Type : " + this.passenger.seatType);
        }
        console.log("Bus No    : " + this.busNumber);
        console.log("Base Fare : ₹" + this.baseFare);
        console.log("Total Fare: ₹" + this.calculateFare());
        console.log("------------------------");
    }
}
//# sourceMappingURL=exp4-3.js.map