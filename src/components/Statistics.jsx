import StatisticsLine from "./StatisticsLine";

function Statistics({ cardio, strength, restDay }) { 
    const total = cardio + strength + restDay;

    if(total === 0){
        return <p>No workouts tracked yet.</p>
    }
    let mostFrequent = "Rest Day"

    if (cardio >= strength && cardio >= restDay) {
        mostFrequent = "Cardio";
    }
    else if (strength >= cardio && strength >= restDay) {
        mostFrequent = "Strength";
    }

    const workoutDonePercentage = Math.round(((cardio + strength) / total) * 100);

    return (
        <div>
            <h2>Workout Statistics</h2>
            <StatisticsLine text="Cardio" value={cardio} />
            <StatisticsLine text="Strength" value={strength} />
            <StatisticsLine text="Rest Days" value={restDay} />
            <StatisticsLine text="Total Workouts" value={total} />
            <StatisticsLine text="Most Frequent Workout Type" value={mostFrequent} />
            <StatisticsLine text="Percentage of Days with Workouts" value={`${workoutDonePercentage}%`} />
        </div>
    );
}

export default Statistics;