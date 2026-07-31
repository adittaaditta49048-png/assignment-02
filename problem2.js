function isElevatorSafe(weights) {
    // Write your code here

    if (!Array.isArray(weights)) {
        return "Invalid";
    }

    let i, sum = 0;

    for ( i = 0; i < weights.length; i++) {
        sum += weights[i];
    }

    if (sum > 400) {
        return false;
    }

    return true;

}