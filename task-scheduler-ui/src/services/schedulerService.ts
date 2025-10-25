import axios from 'axios';
import { TaskInput, ScheduleResponse } from '../types';

const API_URL = 'http://localhost:5126/api/v1';

export const schedulerService = {
  async scheduleProject(projectId: string, tasks: TaskInput[]): Promise<ScheduleResponse> {
    const response = await axios.post<ScheduleResponse>(
      `${API_URL}/projects/${projectId}/schedule`,
      { tasks }
    );
    return response.data;
  },
};
