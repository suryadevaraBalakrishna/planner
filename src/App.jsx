
import React, { useState, useEffect } from 'react';
import 'animate.css';
import { Select, Card, Tag, Modal } from 'antd';
import {
  Plus,
  CalendarDays,
  Clock,
  Trash2,
  CheckCircle2,
  ListTodo
} from 'lucide-react';
import { usePlanner } from './store/usePlanner';

export default function App() {

  const [open, setOpen] = useState(false);
  const [priority, setPriority] = useState('');
  const [selectedDate, setSelectedDate] = useState(null);
  const [Timer, setTimer] = useState(new Date().toLocaleTimeString());

  const { tasks, addTasks, deleteTask, updateTask } = usePlanner();

  // Convert a task date to YYYY-MM-DD using the user's local date.
  const getDateKey = (value) => {
    if (!value) return '';
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return '';
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  };

  // When no date is selected, show every task.
  const filteredTasks = selectedDate
    ? tasks.filter((item) => getDateKey(item.createdAt) === selectedDate)
    : tasks;

  // Create Task
  let createTask = (event) => {
    event.preventDefault();

    let data = {
      title: event.target.title.value,
      description: event.target.description.value,
      status: 'pending',
      id: Date.now(),
      createdAt: new Date(),
      priority: priority
    };

    addTasks(data);

    event.target.reset();
    setPriority('');
    setOpen(false);
  };

  // Close Modal
  let handleClose = () => {
    setOpen(false);
  };

  // Timer
  useEffect(() => {
    const interval = setInterval(() => {
      setTimer(new Date().toLocaleTimeString());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">

      {/* Header */}
      <nav className="bg-white min-h-[76px] sticky top-0 z-20 border-b border-slate-200/80 px-4 md:px-8 py-3 flex flex-wrap items-center justify-between gap-3 shadow-sm">

        <div className="flex items-center gap-3">

          <div className="bg-blue-600 text-white w-11 h-11 rounded-2xl flex items-center justify-center shadow-lg shadow-blue-200">
            <ListTodo size={23} />
          </div>

          <div>
            <h1 className="text-xl font-bold tracking-tight text-slate-800">
              Task<span className="text-blue-600">Planner</span>
            </h1>

            <p className="text-[11px] text-slate-400">
              Organize your daily workflow
            </p>
          </div>

        </div>

        <div className="flex items-center gap-2 sm:gap-4">

          <div className="hidden sm:flex items-center gap-2 bg-slate-50 px-4 py-2.5 rounded-xl border border-slate-200">
            <Clock size={17} className="text-blue-600" />
            <span className="font-semibold text-sm">{Timer}</span>
          </div>

          <div className="flex items-center gap-2">
            <CalendarDays size={18} className="text-slate-500" />

            <input
              type="date"
              aria-label="Filter tasks by creation date"
              value={selectedDate || ''}
              onChange={(event) => setSelectedDate(event.target.value || null)}
              className="h-10 w-[150px] sm:w-[170px] rounded-lg border border-slate-200 bg-white px-2 text-sm text-slate-600 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>

        </div>

      </nav>


      {/* Main Dashboard */}
      <main className="mx-auto max-w-[1600px] px-4 md:px-8 py-8 pb-24">

        {/* Dashboard Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-8">

          <div>
            <h2 className="text-3xl font-extrabold tracking-tight text-slate-900">
              My Tasks
            </h2>

            <p className="text-sm text-slate-500 mt-1">
              {selectedDate ? `Showing tasks created on ${selectedDate}.` : 'Manage your workflow, track progress, and stay focused.'}
            </p>
          </div>

          <div className="flex items-center gap-3 bg-white rounded-2xl px-5 py-3.5 shadow-sm border border-slate-200">
            <CheckCircle2 size={19} className="text-green-500" />

            <span className="text-sm font-medium">
              {filteredTasks.length} {selectedDate ? 'Tasks on Selected Date' : 'Tasks Created'}
            </span>
          </div>

        </div>


        {/* Task Columns */}
        <section className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5 items-start">


          {/* HIGH PRIORITY */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow overflow-hidden flex flex-col min-h-[460px]">

            <div className="p-5 bg-gradient-to-r from-red-50 to-white border-b border-slate-100 flex items-center justify-between">

              <div className="flex items-center gap-3">
                <div className="w-3 h-3 rounded-full bg-red-500" />

                <div>
                  <h3 className="font-bold text-slate-800">
                    High Priority
                  </h3>

                  <p className="text-xs text-slate-500 mt-1">
                    Important tasks
                  </p>
                </div>
              </div>

              <span className="bg-white border border-slate-100 px-3 py-1.5 rounded-xl text-sm font-bold shadow-sm">
                {filteredTasks.filter(item => item.priority === 'high').length}
              </span>

            </div>

            <div className="p-4 flex-1">

              <button
                onClick={() => setOpen(true)}
                className="w-full border border-dashed border-slate-300 hover:border-blue-400 hover:bg-blue-50 text-slate-500 hover:text-blue-600 rounded-xl py-3.5 flex items-center justify-center gap-2 text-sm font-semibold transition-all duration-200"
              >
                <Plus size={18} />
                Add New Task
              </button>

              <div className="flex flex-col gap-4 mt-5">

                {filteredTasks.filter(item => item.priority === 'high').map((item, index) => (

                  <Card
                    key={item.id}
                    hoverable
                    className="!rounded-xl !border-slate-200 hover:!border-blue-300 transition-all"
                    styles={{ body: { padding: '16px' } }}
                  >

                    <div className="flex justify-between items-start gap-2">

                      <div className="flex-1 min-w-0">
                        <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-2">
                          TASK-{String(item.id).slice(-6)}
                        </p>

                        <h4 className="font-bold text-slate-900 text-base break-words">
                          {item.title}
                        </h4>
                      </div>

                      <button type="button" aria-label="Delete task" className="text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg p-2 transition-colors" onClick={() => deleteTask(item.id)}>
                        <Trash2 size={17} />
                      </button>

                    </div>

                    <p className="text-sm text-slate-500 mt-3 leading-relaxed whitespace-pre-wrap break-words">
                      {item.description || 'No description provided.'}
                    </p>
                    <p className="text-xs text-slate-400 mt-3 flex items-center gap-1.5">
                      <CalendarDays size={13} />
                      Created {getDateKey(item.createdAt) || 'Date unavailable'}
                    </p>

                    <div className="border-t border-slate-100 mt-4 pt-4">

                      <div className="flex items-center justify-between gap-2 flex-wrap">

                        <Tag color={item.status === 'completed' ? 'success' : item.status === 'in-progress' ? 'processing' : 'default'}>
                          {item.status === 'in-progress' ? 'In Progress' : item.status === 'completed' ? 'Completed' : 'Pending'}
                        </Tag>

                        <Tag color="red">
                          HIGH
                        </Tag>

                      </div>

                      <div className="mt-4">
                        <Select
                          placeholder="Change Status"
                          className="w-full"
                          size="middle"
                          value={item.status}
                          onChange={(status) => updateTask(item.id, status)}
                        >
                          <Select.Option value="pending">Pending</Select.Option>
                          <Select.Option value="in-progress">In Progress</Select.Option>
                          <Select.Option value="completed">Completed</Select.Option>
                        </Select>
                      </div>

                      {/* <p>{item.createdAt.toLocaleDateString()}</p> */}
                    </div>

                  </Card>

                ))}

                {filteredTasks.filter(item => item.priority === 'high').length === 0 && (
                  <div className="rounded-xl border border-dashed border-slate-200 bg-slate-50/70 py-10 px-4 text-center">
                    <ListTodo size={25} className="mx-auto text-slate-300 mb-2" />
                    <p className="text-sm font-medium text-slate-500">No tasks here yet</p>
                    <p className="text-xs text-slate-400 mt-1">Add a task or change the date filter.</p>
                  </div>
                )}

              </div>

            </div>

          </div>


          {/* MEDIUM PRIORITY */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow overflow-hidden flex flex-col min-h-[460px]">

            <div className="p-5 bg-gradient-to-r from-amber-50 to-white border-b border-slate-100 flex items-center justify-between">

              <div className="flex items-center gap-3">
                <div className="w-3 h-3 rounded-full bg-yellow-500" />

                <div>
                  <h3 className="font-bold text-slate-800">
                    Medium Priority
                  </h3>

                  <p className="text-xs text-slate-500 mt-1">
                    Regular tasks
                  </p>
                </div>
              </div>

              <span className="bg-white border border-slate-100 px-3 py-1.5 rounded-xl text-sm font-bold shadow-sm">
                {filteredTasks.filter(item => item.priority === 'medium').length}
              </span>

            </div>

            <div className="p-4 flex-1">

              <button
                onClick={() => setOpen(true)}
                className="w-full border border-dashed border-slate-300 hover:border-blue-400 hover:bg-blue-50 text-slate-500 hover:text-blue-600 rounded-xl py-3.5 flex items-center justify-center gap-2 text-sm font-semibold transition-all duration-200"
              >
                <Plus size={18} />
                Add New Task
              </button>

              <div className="flex flex-col gap-4 mt-5">

                {filteredTasks.filter(item => item.priority === 'medium').map((item, index) => (

                  <Card
                    key={item.id}
                    hoverable
                    className="!rounded-xl !border-slate-200 hover:!border-blue-300 transition-all"
                    styles={{ body: { padding: '16px' } }}
                  >

                    <div className="flex justify-between items-start gap-2">

                      <div className="flex-1 min-w-0">
                        <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-2">
                          TASK-{String(item.id).slice(-6)}
                        </p>

                        <h4 className="font-bold text-slate-900 text-base break-words">
                          {item.title}
                        </h4>
                      </div>

                      <button type="button" aria-label="Delete task" className="text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg p-2 transition-colors" onClick={() => deleteTask(item.id)}>
                        <Trash2 size={17} />
                      </button>

                    </div>

                    <p className="text-sm text-slate-500 mt-3 leading-relaxed whitespace-pre-wrap break-words">
                      {item.description || 'No description provided.'}
                    </p>
                    <p className="text-xs text-slate-400 mt-3 flex items-center gap-1.5">
                      <CalendarDays size={13} />
                      Created {getDateKey(item.createdAt) || 'Date unavailable'}
                    </p>

                    <div className="border-t border-slate-100 mt-4 pt-4">

                      <div className="flex items-center justify-between gap-2 flex-wrap">

                        <Tag color={item.status === 'completed' ? 'success' : item.status === 'in-progress' ? 'processing' : 'default'}>
                          {item.status === 'in-progress' ? 'In Progress' : item.status === 'completed' ? 'Completed' : 'Pending'}
                        </Tag>

                        <Tag color="gold">
                          MEDIUM
                        </Tag>

                      </div>

                      <div className="mt-4">
                        <Select
                          placeholder="Change Status"
                          className="w-full"
                          size="middle"
                          value={item.status}
                          onChange={(status) => updateTask(item.id, status)}
                        >
                          <Select.Option value="pending">
                            Pending
                          </Select.Option>

                          <Select.Option value="in-progress">
                            In Progress
                          </Select.Option>

                          <Select.Option value="completed">
                            Completed
                          </Select.Option>
                        </Select>
                      </div>
                      {/* <p>{item.createdAt.toLocaleDateString()}</p> */}
                    </div>

                  </Card>

                ))}

                {filteredTasks.filter(item => item.priority === 'medium').length === 0 && (
                  <div className="rounded-xl border border-dashed border-slate-200 bg-slate-50/70 py-10 px-4 text-center">
                    <ListTodo size={25} className="mx-auto text-slate-300 mb-2" />
                    <p className="text-sm font-medium text-slate-500">No tasks here yet</p>
                    <p className="text-xs text-slate-400 mt-1">Add a task or change the date filter.</p>
                  </div>
                )}

              </div>

            </div>

          </div>


          {/* LOW PRIORITY */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow overflow-hidden flex flex-col min-h-[460px]">

            <div className="p-5 bg-gradient-to-r from-emerald-50 to-white border-b border-slate-100 flex items-center justify-between">

              <div className="flex items-center gap-3">
                <div className="w-3 h-3 rounded-full bg-green-500" />

                <div>
                  <h3 className="font-bold text-slate-800">
                    Low Priority
                  </h3>

                  <p className="text-xs text-slate-500 mt-1">
                    Less urgent tasks
                  </p>
                </div>
              </div>

              <span className="bg-white border border-slate-100 px-3 py-1.5 rounded-xl text-sm font-bold shadow-sm">
                {filteredTasks.filter(item => item.priority === 'low').length}
              </span>

            </div>

            <div className="p-4 flex-1">

              <button
                onClick={() => setOpen(true)}
                className="w-full border border-dashed border-slate-300 hover:border-blue-400 hover:bg-blue-50 text-slate-500 hover:text-blue-600 rounded-xl py-3.5 flex items-center justify-center gap-2 text-sm font-semibold transition-all duration-200"
              >
                <Plus size={18} />
                Add New Task
              </button>

              <div className="flex flex-col gap-4 mt-5">

                {filteredTasks.filter(item => item.priority === 'low').map((item, index) => (

                  <Card
                    key={item.id}
                    hoverable
                    className="!rounded-xl !border-slate-200 hover:!border-blue-300 transition-all"
                    styles={{ body: { padding: '16px' } }}
                  >

                    <div className="flex justify-between items-start gap-2">

                      <div className="flex-1 min-w-0">
                        <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-2">
                          TASK-{String(item.id).slice(-6)}
                        </p>

                        <h4 className="font-bold text-slate-900 text-base break-words">
                          {item.title}
                        </h4>
                      </div>

                      <button type="button" aria-label="Delete task" className="text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg p-2 transition-colors" onClick={() => deleteTask(item.id)}>
                        <Trash2 size={17} />
                      </button>

                    </div>

                    <p className="text-sm text-slate-500 mt-3 leading-relaxed whitespace-pre-wrap break-words">
                      {item.description || 'No description provided.'}
                    </p>
                    <p className="text-xs text-slate-400 mt-3 flex items-center gap-1.5">
                      <CalendarDays size={13} />
                      Created {getDateKey(item.createdAt) || 'Date unavailable'}
                    </p>

                    <div className="border-t border-slate-100 mt-4 pt-4">

                      <div className="flex items-center justify-between gap-2 flex-wrap">

                        <Tag color={item.status === 'completed' ? 'success' : item.status === 'in-progress' ? 'processing' : 'default'}>
                          {item.status === 'in-progress' ? 'In Progress' : item.status === 'completed' ? 'Completed' : 'Pending'}
                        </Tag>

                        <Tag color="green">
                          LOW
                        </Tag>

                      </div>

                      <div className="mt-4">
                        <Select
                          placeholder="Change Status"
                          className="w-full"
                          size="middle"
                          value={item.status}
                          onChange={(status) => updateTask(item.id, status)}
                        >
                          <Select.Option value="pending">Pending</Select.Option>
                          <Select.Option value="in-progress">In Progress</Select.Option>
                          <Select.Option value="completed">Completed</Select.Option>
                        </Select>
                      </div>
                      {/* <p>{item.createdAt.toLocaleDateString()}</p> */}
                    </div>

                  </Card>

                ))}

                {filteredTasks.filter(item => item.priority === 'low').length === 0 && (
                  <div className="rounded-xl border border-dashed border-slate-200 bg-slate-50/70 py-10 px-4 text-center">
                    <ListTodo size={25} className="mx-auto text-slate-300 mb-2" />
                    <p className="text-sm font-medium text-slate-500">No tasks here yet</p>
                    <p className="text-xs text-slate-400 mt-1">Add a task or change the date filter.</p>
                  </div>
                )}

              </div>

            </div>

          </div>

        </section>

      </main>


      {/* Footer */}
      <footer className="bg-white/95 backdrop-blur border-t border-slate-200 fixed bottom-0 left-0 w-full z-20 px-4 md:px-8 py-3">

        <div className="flex items-center justify-between">

          <div className="flex items-center gap-2">
            <ListTodo size={18} className="text-blue-600" />

            <p className="text-sm font-semibold text-slate-700">
              Total Tasks:
              <span className="text-blue-600 ml-1">
                {tasks.length}
              </span>
              {selectedDate && <span className="text-xs font-normal text-slate-400 ml-2">({filteredTasks.length} shown)</span>}
            </p>
          </div>

          <p className="text-xs text-slate-400">
            Copyright © 2026 Task Planner
          </p>

        </div>

      </footer>


      {/* Add Task Modal */}
      <Modal
        open={open}
        footer={null}
        onCancel={handleClose}
        maskClosable={false}
        centered
        width={480}
        title={null}
      >

        <div className="py-3">

          <div className="flex items-center gap-3 mb-6">

            <div className="bg-blue-50 text-blue-600 p-3 rounded-xl">
              <Plus size={23} />
            </div>

            <div>
              <h2 className="text-xl font-bold text-slate-800">
                Add New Task
              </h2>

              <p className="text-sm text-slate-400">
                Enter your task details below.
              </p>
            </div>

          </div>

          <form
            className="flex flex-col gap-4"
            onSubmit={createTask}
          >

            <div>
              <label className="block text-sm font-semibold text-slate-600 mb-2">
                Task Title
              </label>

              <input
                type="text"
                placeholder="Enter task title"
                name="title"
                required
                className="w-full border border-slate-200 bg-slate-50/60 p-3 rounded-xl outline-none focus:bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-600 mb-2">
                Description
              </label>

              <textarea
                placeholder="Write task description..."
                name="description"
                rows="4"
                className="w-full border border-slate-200 bg-slate-50/60 p-3 rounded-xl outline-none focus:bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all resize-none"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-600 mb-2">
                Priority
              </label>

              <Select
                placeholder="Select Priority"
                value={priority || undefined}
                onChange={(value) => setPriority(value)}
                className="w-full"
                size="large"
              >
                <Select.Option value="high">High</Select.Option>
                <Select.Option value="medium">Medium</Select.Option>
                <Select.Option value="low">Low</Select.Option>
              </Select>
            </div>

            <button
              type="submit"
              disabled={!priority}
              className="bg-blue-600 hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold py-3 rounded-xl flex items-center justify-center gap-2 transition-all duration-300 shadow-md shadow-blue-100 mt-2"
            >
              <Plus size={18} />
              Create Task
            </button>

          </form>

        </div>

      </Modal>

    </div>
  );
}
