
class FitnessAnalytics {
    constructor(data) {
        this.data = data;
    }

    validateData() {
        if (!Array.isArray(this.data) || this.data.length === 0) {
            throw new Error("Dataset is empty");
        }
    }

    getActiveUsers() {
        this.validateData();
        return this.data.filter(user => user.steps > 7000);
    }

    getAverageCalories() {
        this.validateData();

        let total = this.data.reduce((sum, user) => sum + user.calories, 0);
        return total / this.data.length;
    }

    getUserSummary() {
        this.validateData();

        return this.data.map(user =>
            user.user + " walked " + user.steps + " steps and burned " + user.calories + " calories"
        );
    }
}

let data = [
    { user: "A", steps: 8000, calories: 300 },
    { user: "B", steps: 12000, calories: 500 },
    { user: "C", steps: 4000, calories: 200 }
];

try {
    let fitness = new FitnessAnalytics(data);

    console.log(fitness.getActiveUsers());
    console.log(fitness.getAverageCalories());
    console.log(fitness.getUserSummary());
} catch (error) {
    console.log(error.message);
}

try {
    let emptyData = new FitnessAnalytics([]);
    console.log(emptyData.getActiveUsers());
} catch (error) {
    console.log(error.message);
}
