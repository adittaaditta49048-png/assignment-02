function matchWinner(teamAGoals, teamBGoals) {

    if (typeof teamAGoals != "number" || typeof teamBGoals != "number") {
        return "Invalid";
    }

    if (Number.isNaN(teamAGoals) || Number.isNaN(teamBGoals)) {
        return "Invalid";
    }

    if (teamAGoals > teamBGoals) {
        return "Team A Won";
    }

    if (teamBGoals > teamAGoals) {
        return "Team B Won";
    }

    return "Draw";
}