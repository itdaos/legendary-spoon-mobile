import { getTodaysPoints } from '../utils/pointsCalculator';

export default function DailyPointsBlock() {
    const todaysPoints = getTodaysPoints();

    return (
        <div className="bg-white rounded-lg p-3 border border-gray-200 flex flex-col items-left justify-between">
            <h3 className="text-md font-semibold text-gray-900 m-0">
                Daily Points
            </h3>
            <p className="text-sm text-gray-600 mt-1">
                {todaysPoints}
            </p>
        </div>
    );
}
