<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Http\Requests\TaskRequest;
use App\Models\Task;

class TaskController extends Controller
{
    public function index()
    {
        try {
            $tasks = Task::get();

            return response()->json($tasks);
        } catch (\Throwable $th) {
            logger($th);

            return response($th)->json(['message' => 'Error fetching data'], 500);
        }
    }

    public function store(TaskRequest $request)
    {
        try {
            $input = $request->validated();

            // Create task
            $task = Task::create($input);

            return response()->json(['message' => 'Task created successfully'], 201);
        } catch (\Throwable $th) {
            logger($th);

            return response($th)->json(['message' => 'Error creating task'], 500);
        }
    }
}
