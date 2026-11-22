
class User {
    constructor(name, rating) {
        this.name = name;
        this.rating = rating;
    }
}

class Driver extends User {
    constructor(name, rating, vehicle) {
        super(name, rating);
        this.vehicle = vehicle;
    }
}

class Trip {
    constructor(fromLocation, toLocation, distance) {
        this.fromLocation = fromLocation;
        this.toLocation = toLocation;
        this.distance = distance;
    }

    calculateFare() {
        if (this.distance === undefined || this.distance === null || this.distance === "" || this.distance < 0) {
            throw new Error("Invalid distance");
        }

        return this.distance * 12;
    }
}

let driver = new Driver("Rahul", 4.8, "Car");

try {
    let trip = new Trip("Mathura", "Agra", 60);
    console.log("Driver:", driver.name);
    console.log("Vehicle:", driver.vehicle);
    console.log("Fare:", trip.calculateFare());
} catch (error) {
    console.log(error.message);
}

try {
    let trip2 = new Trip("Mathura", "Delhi", -10);
    console.log(trip2.calculateFare());
} catch (error) {
    console.log(error.message);
}
