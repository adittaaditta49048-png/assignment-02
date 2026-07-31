function calculateAiCost(tokensUsed) {
    // Write your code here.
       if (typeof tokensUsed !== "number" || isNaN(tokensUsed) || tokensUsed < 0) {
        return "Invalid";
    }

    if (tokensUsed <= 500) {
        return 0;
    }


    let extra = tokensUsed - 500;


    let blocks = Math.floor(extra / 100);

    let cost = blocks * 5;

    return cost;
}