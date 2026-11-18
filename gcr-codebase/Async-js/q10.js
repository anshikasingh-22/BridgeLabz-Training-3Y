function deliveryStep(step, message) {
    return new Promise((resolve, reject) => {
        const delay = Math.floor(Math.random() * 1000) + 1000;

        setTimeout(() => {
            if (Math.random() > 0.2) {
                console.log(`Step ${step}: ${message}`);
                resolve();
            } else {
                reject(`Step ${step} failed`);
            }
        }, delay);
    });
}

async function runPipeline() {
    try {
        console.log("Start Pipeline");

        await deliveryStep(1, "Order taken");
        await deliveryStep(2, "Food prepared");
        await deliveryStep(3, "Package ready");
        await deliveryStep(4, "Out for delivery");
        await deliveryStep(5, "Delivered");

        console.log("Delivery completed!");

    } catch (error) {
        console.log("Pipeline failed!", error);
    }
}

runPipeline();