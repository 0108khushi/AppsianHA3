# AI-Powered Task Scheduler

Automatically plan your work with intelligent dependency resolution using topological sort algorithm.

## Features

- Automatic task scheduling with dependency resolution
- DAG (Directed Acyclic Graph) validation
- Topological sort for optimal task ordering
- Visual timeline display
- Estimated hours and due dates
- Suggested start dates for each task
- Mobile-responsive design
- Real-time schedule generation

## Technology Stack

**Backend:**
- .NET 9.0 Web API
- Topological Sort Algorithm (Kahn's Algorithm)
- In-memory processing
- CORS enabled

**Frontend:**
- React 18 with TypeScript
- Axios for API calls
- CSS3 with gradients
- Responsive design

## Setup & Run

### Backend:
```bash
cd TaskSchedulerAPI
dotnet restore
dotnet build
dotnet run
```
API: http://localhost:5126

### Frontend:
```bash
cd task-scheduler-ui
npm install
npm start
```
App: http://localhost:3000

## How It Works

1. **Input Tasks**: Add tasks with title, estimated hours, due date, and dependencies
2. **DAG Validation**: System checks for circular dependencies
3. **Topological Sort**: Determines optimal execution order
4. **Schedule Generation**: Creates timeline with suggested start dates
5. **Visual Display**: Shows ordered tasks with timeline

## Algorithm Explanation

### Topological Sort
- Uses Kahn's algorithm with in-degree calculation
- Ensures all dependencies are completed before dependent tasks
- Orders tasks by due date when multiple paths exist
- Detects circular dependencies and returns error

### Schedule Calculation
- Assumes 8-hour workday
- Calculates days needed per task
- Suggests sequential start dates
- Respects dependency order

## API Endpoints

**POST** `/api/v1/projects/{projectId}/schedule`

Request:
```json
{
  "tasks": [
    {
      "title": "Design API",
      "estimatedHours": 5,
      "dueDate": "2025-10-25",
      "dependencies": []
    },
    {
      "title": "Implement Backend",
      "estimatedHours": 12,
      "dueDate": "2025-10-28",
      "dependencies": ["Design API"]
    }
  ]
}
```

Response:
```json
{
  "recommendedOrder": ["Design API", "Implement Backend"],
  "schedule": [
    {
      "title": "Design API",
      "estimatedHours": 5,
      "dueDate": "2025-10-25T00:00:00",
      "order": 1,
      "suggestedStartDate": "2025-01-20T00:00:00"
    }
  ]
}
```

## Usage

1. Open http://localhost:3000
2. Add at least one task with title and estimated hours
3. Optionally set due dates
4. For tasks after the first, select dependencies
5. Click "Generate Schedule"
6. View optimized task order and timeline
7. Click "Create New Schedule" to start over

## Project Structure

```
assn4/
├── TaskSchedulerAPI/           # .NET Backend
│   ├── Models/
│   │   └── TaskNode.cs        # Task model
│   ├── DTOs/
│   │   └── ScheduleRequestDto.cs  # Request/Response DTOs
│   ├── Services/
│   │   └── TaskSchedulerService.cs  # Scheduling logic
│   ├── Properties/
│   │   └── launchSettings.json
│   └── Program.cs             # API configuration
│
└── task-scheduler-ui/         # React Frontend
    ├── public/
    │   └── index.html
    ├── src/
    │   ├── components/
    │   │   ├── TaskInput.tsx    # Task input form
    │   │   ├── TaskInput.css
    │   │   ├── ScheduleDisplay.tsx  # Schedule timeline
    │   │   └── ScheduleDisplay.css
    │   ├── services/
    │   │   └── schedulerService.ts  # API calls
    │   ├── types.ts           # TypeScript types
    │   ├── App.tsx
    │   └── App.css
    └── package.json
```

## Validation

- Circular dependencies are detected and rejected
- Empty task lists return error
- Invalid data is caught and reported
- All required fields are validated

## License

Educational project (Assignment 4 - 40 Credits).

Last updated: 2025
