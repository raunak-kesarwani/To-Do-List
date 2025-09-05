from django.shortcuts import render, redirect
from django.http import JsonResponse
from .models import Todo

def index(request):
    todos = Todo.objects.all().order_by('-created_at')
    return render(request, 'todo/index.html', {'todos': todos})

def add_todo(request):
    if request.method == 'POST':
        title = request.POST.get('title')
        if title:
            Todo.objects.create(title=title)
    return redirect('index')

def delete_todo(request, todo_id):
    Todo.objects.filter(id=todo_id).delete()
    return redirect('index')

def complete_todo(request, todo_id):
    todo = Todo.objects.get(id=todo_id)
    todo.completed = not todo.completed
    todo.save()
    return redirect('index')
