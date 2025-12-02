
import React, { useState, useCallback, useEffect } from 'react';
import { Task, Priority, User } from './types';
import MainScreen from './components/MainScreen';
import AddTaskScreen from './components/AddTaskScreen';
import CompletedTasksScreen from './components/CompletedTasksScreen';
import ProfileScreen from './components/ProfileScreen';

const dateToString = (date: Date): string => {
  return date.toISOString().split('T')[0];
};

const getInitialTasks = (): Task[] => {
  const todayStr = dateToString(new Date());
  const tomorrowDate = new Date();
  tomorrowDate.setDate(tomorrowDate.getDate() + 1);
  const tomorrowStr = dateToString(tomorrowDate);

  return [
    { id: '1', name: 'Finalize Presentation', date: todayStr, time: '13:00', endTime: '14:00', priority: Priority.High, isDone: true, notes: 'Review slides with marketing team.' },
    { id: '2', name: 'Book Flights To Seattle', date: todayStr, time: '09:00', endTime: '09:30', priority: Priority.Medium, isDone: true, notes: 'Check for deals on Hopper.' },
    { id: '3', name: 'Buy Travel Insurance', date: todayStr, time: '11:00', endTime: '11:15', priority: Priority.Low, isDone: true },
    { id: '4', name: 'Partners Meeting', date: todayStr, time: '19:00', endTime: '20:30', priority: Priority.High, isDone: false, notes: 'Prepare agenda and print handouts.' },
    { id: '5', name: 'Update Blog', date: todayStr, time: '14:00', endTime: '15:00', priority: Priority.Medium, isDone: false },
    { id: '6', name: 'Dentist Appointment', date: tomorrowStr, time: '10:30', endTime: '11:00', priority: Priority.Personal, isDone: false, notes: 'At Dr. Smith, 5th Avenue.' },
    { id: '7', name: 'Review Project Proposal', date: '2024-07-20', time: '15:00', endTime: '16:30', priority: Priority.Work, isDone: true, notes: 'Focus on budget section.' }
  ];
};

const initialUser: User = {
  name: 'Alex Morgan',
  email: 'alex.morgan@example.com',
};

const App: React.FC = () => {
  const [view, setView] = useState<'list' | 'add' | 'completed' | 'profile'>('list');
  const [tasks, setTasks] = useState<Task[]>(getInitialTasks);
  const [user, setUser] = useState<User>(initialUser);
  const [selectedDate, setSelectedDate] = useState(new Date());

  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    if (typeof window !== 'undefined' && window.localStorage) {
      const storedPrefs = window.localStorage.getItem('theme');
      if (storedPrefs === 'dark' || storedPrefs === 'light') {
        return storedPrefs;
      }
      const userMedia = window.matchMedia('(prefers-color-scheme: dark)');
      if (userMedia.matches) {
        return 'dark';
      }
    }
    return 'light';
  });

  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((prevTheme) => (prevTheme === 'light' ? 'dark' : 'light'));
  }, []);

  const handleAddTask = useCallback((newTaskData: Omit<Task, 'id' | 'isDone'>) => {
    const newTask: Task = {
      ...newTaskData,
      id: crypto.randomUUID(),
      isDone: false,
    };
    setTasks(prevTasks => [...prevTasks, newTask].sort((a, b) => a.time.localeCompare(b.time)));
    const taskDate = new Date(newTaskData.date + 'T00:00:00');
    setSelectedDate(taskDate);
    setView('list');
  }, []);

  const handleAddTasks = useCallback((newTasksData: Omit<Task, 'id' | 'isDone'>[]) => {
      const newTasks: Task[] = newTasksData.map(taskData => ({
          ...taskData,
          id: crypto.randomUUID(),
          isDone: false,
      }));
      setTasks(prevTasks => [...prevTasks, ...newTasks].sort((a, b) => a.time.localeCompare(b.time)));
      if (newTasksData.length > 0) {
          const firstTaskDate = new Date(newTasksData[0].date + 'T00:00:00');
          setSelectedDate(firstTaskDate);
      }
      setView('list');
  }, []);

  const handleToggleTask = useCallback((taskId: string) => {
    setTasks(prevTasks =>
      prevTasks.map(task =>
        task.id === taskId ? { ...task, isDone: !task.isDone } : task
      )
    );
  }, []);
  
  const handleDateChange = useCallback((date: Date) => {
    setSelectedDate(date);
  }, []);
  
  const handleShowCompleted = useCallback(() => {
    setView('completed');
  }, []);

  const handleShowProfile = useCallback(() => {
    setView('profile');
  }, []);

  const handleUpdateUser = useCallback((updatedUser: User) => {
    setUser(updatedUser);
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 dark:bg-gray-900">
      <div className="relative w-full max-w-[375px] h-[812px] bg-gray-50 dark:bg-gray-800 overflow-hidden shadow-2xl rounded-3xl">
        {view === 'list' && (
          <MainScreen
            tasks={tasks}
            selectedDate={selectedDate}
            onDateChange={handleDateChange}
            onToggleTask={handleToggleTask}
            onAddTask={() => setView('add')}
            onAddTasks={handleAddTasks}
            onShowCompleted={handleShowCompleted}
            onShowProfile={handleShowProfile}
            theme={theme}
            toggleTheme={toggleTheme}
          />
        )}
        {view === 'add' && (
          <AddTaskScreen
            onSave={handleAddTask}
            onCancel={() => setView('list')}
            initialDate={selectedDate}
          />
        )}
        {view === 'completed' && (
          <CompletedTasksScreen
            tasks={tasks}
            onToggleTask={handleToggleTask}
            onBack={() => setView('list')}
          />
        )}
        {view === 'profile' && (
          <ProfileScreen
            user={user}
            tasks={tasks}
            onBack={() => setView('list')}
            onUpdateUser={handleUpdateUser}
          />
        )}
      </div>
    </div>
  );
};

export default App;
