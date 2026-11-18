function serverA() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (Math.random() > 0.2) {
                resolve("Server A completed");
            } else {
                reject("Server A failed");
            }
        }, 2000);
    });
}

function serverB() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (Math.random() > 0.2) {
                resolve("Server B completed");
            } else {
                reject("Server B failed");
            }
        }, 3000);
    });
}

const promiseA = serverA();
const promiseB = serverB();

Promise.all([promiseA, promiseB])
    .then(() => {
        console.log("Deployment completed for all servers");
    })
    .catch(error => {
        console.log(error);
    });

Promise.race([promiseA, promiseB])
    .then(response => {
        console.log("Fastest response:", response);
    })
    .catch(error => {
        console.log(error);
    });