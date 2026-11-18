function getBugs() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const failed = Math.random() < 0.5;

            if (failed) {
                reject("API request failed");
            } else {
                resolve(["UI glitch", "API timeout", "Login failure"]);
            }
        }, 1000);
    });
}

getBugs()
    .then(bugs => {
        console.table(bugs);
    })
    .catch(error => {
        console.log(error);
    });