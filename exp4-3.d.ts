import type { Passenger } from "./exp4-2.js";
export declare class Ticket {
    passenger: Passenger;
    private baseFare;
    busNumber: number;
    constructor(passenger: Passenger, baseFare: number, busNumber: number);
    calculateFare(): number;
    printTicket(): void;
}
//# sourceMappingURL=exp4-3.d.ts.map