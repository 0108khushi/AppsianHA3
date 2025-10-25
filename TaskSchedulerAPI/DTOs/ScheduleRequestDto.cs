namespace TaskSchedulerAPI.DTOs
{
    public class TaskInput
    {
        public string Title { get; set; } = string.Empty;
        public int EstimatedHours { get; set; }
        public string? DueDate { get; set; }
        public List<string> Dependencies { get; set; } = new();
    }

    public class ScheduleRequestDto
    {
        public List<TaskInput> Tasks { get; set; } = new();
    }

    public class ScheduleResponseDto
    {
        public List<string> RecommendedOrder { get; set; } = new();
        public string? Error { get; set; }
        public List<TaskScheduleInfo> Schedule { get; set; } = new();
    }

    public class TaskScheduleInfo
    {
        public string Title { get; set; } = string.Empty;
        public int EstimatedHours { get; set; }
        public DateTime? DueDate { get; set; }
        public int Order { get; set; }
        public DateTime? SuggestedStartDate { get; set; }
    }
}
