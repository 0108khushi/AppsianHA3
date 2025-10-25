using TaskSchedulerAPI.Models;
using TaskSchedulerAPI.DTOs;

namespace TaskSchedulerAPI.Services
{
    public class TaskSchedulerService
    {
        public ScheduleResponseDto ScheduleTasks(List<TaskInput> taskInputs)
        {
            try
            {
                var tasks = taskInputs.Select(t => new TaskNode
                {
                    Title = t.Title,
                    EstimatedHours = t.EstimatedHours,
                    DueDate = ParseDate(t.DueDate),
                    Dependencies = t.Dependencies,
                    Priority = 0
                }).ToList();

                if (!ValidateDAG(tasks))
                {
                    return new ScheduleResponseDto
                    {
                        Error = "Circular dependency detected. Tasks cannot have circular dependencies."
                    };
                }

                var sortedTasks = TopologicalSort(tasks);
                
                AssignPriorities(sortedTasks);
                
                var schedule = CreateSchedule(sortedTasks);

                return new ScheduleResponseDto
                {
                    RecommendedOrder = sortedTasks.Select(t => t.Title).ToList(),
                    Schedule = schedule
                };
            }
            catch (Exception ex)
            {
                return new ScheduleResponseDto
                {
                    Error = $"Error scheduling tasks: {ex.Message}"
                };
            }
        }

        private DateTime? ParseDate(string? dateString)
        {
            if (string.IsNullOrWhiteSpace(dateString))
                return null;

            if (DateTime.TryParse(dateString, out var date))
                return date;

            return null;
        }

        private bool ValidateDAG(List<TaskNode> tasks)
        {
            var visited = new HashSet<string>();
            var recursionStack = new HashSet<string>();
            var taskMap = tasks.ToDictionary(t => t.Title, t => t);

            foreach (var task in tasks)
            {
                if (HasCycle(task.Title, taskMap, visited, recursionStack))
                    return false;
            }

            return true;
        }

        private bool HasCycle(string taskTitle, Dictionary<string, TaskNode> taskMap,
            HashSet<string> visited, HashSet<string> recursionStack)
        {
            if (recursionStack.Contains(taskTitle))
                return true;

            if (visited.Contains(taskTitle))
                return false;

            if (!taskMap.ContainsKey(taskTitle))
                return false;

            visited.Add(taskTitle);
            recursionStack.Add(taskTitle);

            var task = taskMap[taskTitle];
            foreach (var dependency in task.Dependencies)
            {
                if (HasCycle(dependency, taskMap, visited, recursionStack))
                    return true;
            }

            recursionStack.Remove(taskTitle);
            return false;
        }

        private List<TaskNode> TopologicalSort(List<TaskNode> tasks)
        {
            var taskMap = tasks.ToDictionary(t => t.Title, t => t);
            var inDegree = new Dictionary<string, int>();
            var adjList = new Dictionary<string, List<string>>();

            foreach (var task in tasks)
            {
                inDegree[task.Title] = 0;
                adjList[task.Title] = new List<string>();
            }

            foreach (var task in tasks)
            {
                foreach (var dependency in task.Dependencies)
                {
                    if (taskMap.ContainsKey(dependency))
                    {
                        adjList[dependency].Add(task.Title);
                        inDegree[task.Title]++;
                    }
                }
            }

            var queue = new Queue<string>();
            foreach (var task in tasks)
            {
                if (inDegree[task.Title] == 0)
                    queue.Enqueue(task.Title);
            }

            var sorted = new List<TaskNode>();

            while (queue.Count > 0)
            {
                var current = queue.Dequeue();
                sorted.Add(taskMap[current]);

                foreach (var neighbor in adjList[current])
                {
                    inDegree[neighbor]--;
                    if (inDegree[neighbor] == 0)
                        queue.Enqueue(neighbor);
                }
            }

            var dueDateSorted = sorted.OrderBy(t => t.DueDate ?? DateTime.MaxValue).ToList();

            return dueDateSorted;
        }

        private void AssignPriorities(List<TaskNode> tasks)
        {
            for (int i = 0; i < tasks.Count; i++)
            {
                tasks[i].Priority = i + 1;
            }
        }

        private List<TaskScheduleInfo> CreateSchedule(List<TaskNode> tasks)
        {
            var schedule = new List<TaskScheduleInfo>();
            var currentDate = DateTime.Now.Date;

            foreach (var task in tasks)
            {
                schedule.Add(new TaskScheduleInfo
                {
                    Title = task.Title,
                    EstimatedHours = task.EstimatedHours,
                    DueDate = task.DueDate,
                    Order = task.Priority,
                    SuggestedStartDate = currentDate
                });

                var hoursPerDay = 8;
                var daysNeeded = (int)Math.Ceiling((double)task.EstimatedHours / hoursPerDay);
                currentDate = currentDate.AddDays(daysNeeded);
            }

            return schedule;
        }
    }
}
