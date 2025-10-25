using TaskSchedulerAPI.DTOs;
using TaskSchedulerAPI.Services;
using Microsoft.AspNetCore.Mvc;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddSingleton<TaskSchedulerService>();

builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowAll",
        policy => policy.AllowAnyOrigin()
                         .AllowAnyHeader()
                         .AllowAnyMethod());
});

var app = builder.Build();

app.UseCors("AllowAll");

app.MapGet("/", () => "Task Scheduler API is running!");

app.MapPost("/api/v1/projects/{projectId}/schedule", 
    ([FromRoute] string projectId, [FromBody] ScheduleRequestDto request, 
     [FromServices] TaskSchedulerService scheduler) =>
{
    if (request.Tasks == null || request.Tasks.Count == 0)
    {
        return Results.BadRequest(new { message = "No tasks provided" });
    }

    var result = scheduler.ScheduleTasks(request.Tasks);

    if (result.Error != null)
    {
        return Results.BadRequest(new { message = result.Error });
    }

    return Results.Ok(result);
});

app.Run();
