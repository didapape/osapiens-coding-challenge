import { Job } from './Job';
import { Task } from '../models/Task';
import area from '@turf/area';
import { Feature, Polygon } from 'geojson';

export class PolygonAreaJob implements Job {
    async run(task: Task): Promise<number> {
        console.log(`Calculating area for task ${task.taskId}...`);

        try {
            const inputGeometry: Feature<Polygon> = JSON.parse(task.geoJson);
            const calculatedArea = area(inputGeometry);
            
            console.log(`Calculated area: ${calculatedArea} square meters`);
            return calculatedArea;
        } catch (error) {
            console.error(`Error calculating area for task ${task.taskId}:`, error);
            throw new Error('Invalid GeoJSON or calculation error');
        }
    }
}
