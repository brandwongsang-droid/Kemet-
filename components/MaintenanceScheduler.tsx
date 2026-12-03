
import React, { useState, useEffect, useMemo } from 'react';
import { RecurringTask, SystemNotification, Asset, MaintenanceFrequency, MaintenanceHistory } from '../types';

const INITIAL_RECURRING_TASKS: RecurringTask[] = [
  { id: 'RT-001', assetId: 'KM-001', description: 'Drill Bit Integrity Scan', frequency: 'WEEKLY', lastPerformed: '2025-05-15', nextDue: '2025-05-22', priority: 'HIGH', status: 'ACTIVE' },
  { id: 'RT-002', assetId: 'KM-003', description: 'Distillation Unit Filter Purge', frequency: 'MONTHLY', lastPerformed: '2025-04-20', nextDue: '2025-05-20', priority: 'CRITICAL', status: 'ACTIVE' },
  { id: 'RT-003', assetId: 'KM-005', description: 'Pump Station Calibration', frequency: 'QUARTERLY', lastPerformed: '2025-03-01', nextDue: '2025-06-01', priority: 'MEDIUM', status: 'PAUSED' }
];

const INITIAL_NOTIFICATIONS: SystemNotification[] = [
  { id: 'N-01', type: 'MAINTENANCE_DUE', message: 'TASK RT-002: Distillation Unit Filter Purge is DUE TODAY.', timestamp: '08:00', read: false, severity: 'CRITICAL' },
  { id: 'N-02', type: 'SYSTEM_ALERT', message: 'Sensor Sync latency exceeding 200ms in Sector 4.', timestamp: '09:12', read: true, severity: 'WARNING' }
];

export const MaintenanceScheduler: React.FC<{ assets: Asset[] }> = ({ assets }) => {
  const [tasks, setTasks] = useState<RecurringTask[]>(INITIAL_RECURRING_TASKS);
  const [history, setHistory] = useState<MaintenanceHistory[]>([]);
  const [notifications, setNotifications] = useState<SystemNotification[]>(INITIAL_NOTIFICATIONS);
  const [showAddForm, setShowAddForm] = useState(false);
  const [activeTab, setActiveTab] = useState<'TASKS' | 'HISTORY'>('TASKS');
  const [newTask, setNewTask] = useState<Partial<RecurringTask>>({
    frequency: 'WEEKLY',
    priority: 'MEDIUM',
    assetId: assets[0]?.id || ''
  });

  const calculateNextDue = (lastDate: string, frequency: MaintenanceFrequency): string => {
    const date = new Date(lastDate);
    switch (frequency) {
      case 'DAILY': date.setDate(date.getDate() + 1); break;
      case 'WEEKLY': date.setDate(date.getDate() + 7); break;
      case 'MONTHLY': date.setMonth(date.getMonth() + 1); break;
      case 'QUARTERLY': date.setMonth(date.getMonth() + 3); break;
      default: date.setDate(date.getDate() + 7);
    }
    return date.toISOString().split('T')[0];
  };

  const handleAddTask = (e: React.FormEvent) => {
    e.preventDefault();
    const lastPerformed = new Date().toISOString().split('T')[0];
    const nextDue = calculateNextDue(lastPerformed, newTask.frequency as MaintenanceFrequency);
    
    const task: RecurringTask = {
      id: `RT-${Math.floor(Math.random() * 1000)}`,
      assetId: newTask.assetId || assets[0].id,
      description: newTask.description || 'Routine Check',
      frequency: newTask.frequency as MaintenanceFrequency,
      lastPerformed,
      nextDue,
      priority: newTask.priority as any,
      status: 'ACTIVE'
    };

    setTasks(prev => [task, ...prev]);
    setShowAddForm(false);
    
    addNotification({
      type: 'MAINTENANCE_DUE',
      message: `SCHEDULED: ${task.description} for ${task.nextDue}`,
      severity: 'INFO'
    });
  };

  const handlePerformTask = (taskId: string) => {
    const now = new Date().toISOString().split('T')[0];
    const taskToUpdate = tasks.find(t => t.id === taskId);
    if (!taskToUpdate) return;

    // Log to history
    const record: MaintenanceHistory = {
      id: `H-${Math.random().toString(36).substr(2, 5).toUpperCase()}`,
      taskId,
      performedAt: now,
      performedBy: 'ADMIN_PRINCIPAL',
      notes: 'Standard preventative procedure completed successfully.',
      status: 'SUCCESS'
    };
    setHistory(prev => [record, ...prev]);

    setTasks(prev => prev.map(task => {
      if (task.id === taskId) {
        const nextDue = calculateNextDue(now, task.frequency);
        addNotification({
          type: 'INFO' as any,
          message: `COMPLETED: ${task.description}. RESCHEDULED FOR ${nextDue}`,
          severity: 'INFO'
        });
        return { ...task, lastPerformed: now, nextDue };
      }
      return task;
    }));
  };

  const addNotification = (config: Partial<SystemNotification>) => {
    const newNote: SystemNotification = {
      id: `N-${Math.random()}`,
      type: config.type || 'MAINTENANCE_DUE',
      message: config.message || '',
      timestamp: new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' }),
      read: false,
      severity: config.severity || 'INFO'
    };
    setNotifications(prev => [newNote, ...prev].slice(0, 20));
  };

  useEffect(() => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const threshold = new Date(today);
    threshold.setDate(today.getDate() + 2);

    const upcomingNotes: SystemNotification[] = [];
    tasks.forEach(task => {
      const due = new Date(task.nextDue);
      due.setHours(0, 0, 0, 0);
      
      if (task.status !== 'ACTIVE') return;

      const isOverdue = due < today;
      const isDueSoon = due <= threshold;

      if (isOverdue || isDueSoon) {
        const uniqueId = `N-AUTO-${task.id}-${task.nextDue}`;
        const alreadyNotified = notifications.some(n => n.id === uniqueId);
        
        if (!alreadyNotified) {
          upcomingNotes.push({
            id: uniqueId,
            type: 'MAINTENANCE_DUE',
            message: `${isOverdue ? 'OVERDUE' : 'URGENT'}: ${task.id} (${task.description}) is ${isOverdue ? 'OVERDUE since' : 'due on'} ${task.nextDue}`,
            timestamp: new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' }),
            read: false,
            severity: isOverdue ? 'CRITICAL' : (task.priority === 'CRITICAL' || task.priority === 'HIGH' ? 'CRITICAL' : 'WARNING')
          });
        }
      }
    });

    if (upcomingNotes.length > 0) {
      setNotifications(prev => [...upcomingNotes, ...prev]);
    }
  }, [tasks]);

  const getAssetName = (id: string) => assets.find(a => a.id === id)?.name || id;

  return (
    <div className="grid grid-cols-12 gap-4 h-full animate-in fade-in duration-500 pb-20">
      {/* Sidebar Notification Hub */}
      <div className="col-span-12 lg:col-span-4 flex flex-col gap-4">
        <div className="bg-white border-2 border-black p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] flex-1 overflow-hidden flex flex-col">
          <div className="flex justify-between items-center mb-4 border-b border-black pb-2">
            <span className="text-[10px] font-bold tracking-widest uppercase italic">Deterministic Alert System</span>
            <span className="text-[8px] bg-black text-white px-2 py-0.5 font-bold">
              {notifications.filter(n => !n.read).length} UNREAD
            </span>
          </div>
          <div className="flex-1 overflow-y-auto space-y-2 pr-1 custom-scrollbar">
            {notifications.map(n => (
              <div 
                key={n.id} 
                className={`p-3 border-2 border-black transition-all cursor-help relative group ${n.read ? 'opacity-40 grayscale bg-gray-50' : 'bg-white hover:translate-x-1'}`}
              >
                {!n.read && <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-600 border-2 border-black rounded-full animate-ping"></div>}
                <div className="flex justify-between items-start mb-1">
                  <span className={`text-[8px] font-black uppercase px-1 border border-black ${n.severity === 'CRITICAL' ? 'bg-red-500 text-white border-red-500' : ''}`}>
                    {n.severity}
                  </span>
                  <span className="text-[8px] mono opacity-40">{n.timestamp}</span>
                </div>
                <p className="text-[10px] leading-tight font-bold uppercase">{n.message}</p>
              </div>
            ))}
          </div>
        </div>

        {/* AI Maintenance Optimizer */}
        <div className="bg-black text-white border-2 border-black p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
           <div className="flex justify-between items-center mb-4 border-b border-white/20 pb-2">
            <span className="text-[10px] font-bold tracking-widest uppercase">Reliability AI // Optimizer</span>
            <span className="text-[8px] bg-white text-black px-1 font-bold">L4_SCHEDULE</span>
          </div>
          <div className="mono text-[9px] leading-relaxed opacity-80 mb-4">
            > SCANNING HISTORICAL DOWN-TIME... <br/>
            > DETECTING REPETITIVE COMPONENT WEAR in RT-001. <br/>
            <div className="text-white font-black mt-2 underline">> ADVISORY: Increase frequency of Scan to 3.5 Days.</div>
          </div>
          <button className="w-full py-3 bg-white text-black text-[10px] font-black uppercase hover:bg-red-500 hover:text-white transition-all border-2 border-black">
            AUTONOMOUS_OPTIMIZATION_START
          </button>
        </div>
      </div>

      {/* Main Orchestrator */}
      <div className="col-span-12 lg:col-span-8 flex flex-col gap-4">
        {/* Tab Selection */}
        <div className="flex bg-white border-2 border-black p-1 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] shrink-0">
          <button 
            onClick={() => setActiveTab('TASKS')}
            className={`flex-1 py-2 text-[10px] font-black uppercase tracking-widest transition-all ${activeTab === 'TASKS' ? 'bg-black text-white' : 'hover:bg-gray-100'}`}
          >
            Active_Schedules
          </button>
          <button 
            onClick={() => setActiveTab('HISTORY')}
            className={`flex-1 py-2 text-[10px] font-black uppercase tracking-widest transition-all ${activeTab === 'HISTORY' ? 'bg-black text-white' : 'hover:bg-gray-100'}`}
          >
            Task_Audit_Ledger
          </button>
        </div>

        {showAddForm && (
          <form onSubmit={handleAddTask} className="bg-white border-2 border-black p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] grid grid-cols-12 gap-4 animate-in slide-in-from-top-4">
            <div className="col-span-12 border-b border-black pb-2 mb-2 flex justify-between items-center">
              <span className="text-[10px] font-black uppercase italic">New Deterministic Workflow Definition</span>
              <button type="button" onClick={() => setShowAddForm(false)} className="text-[10px] font-black hover:text-red-600">ABORT_CMD</button>
            </div>
            <div className="col-span-12 md:col-span-6 space-y-1">
              <label className="text-[9px] font-bold uppercase opacity-60">Task_Descriptor</label>
              <input 
                required
                placeholder="e.g. Ultrasonic Bearing Test"
                className="w-full border-2 border-black p-3 text-xs focus:outline-none focus:bg-gray-50"
                value={newTask.description || ''}
                onChange={e => setNewTask({...newTask, description: e.target.value})}
              />
            </div>
            <div className="col-span-6 md:col-span-3 space-y-1">
              <label className="text-[9px] font-bold uppercase opacity-60">Cadence_Frequency</label>
              <select 
                className="w-full border-2 border-black p-3 text-xs focus:outline-none appearance-none bg-white font-bold"
                value={newTask.frequency}
                onChange={e => setNewTask({...newTask, frequency: e.target.value as any})}
              >
                <option value="DAILY">DAILY</option>
                <option value="WEEKLY">WEEKLY</option>
                <option value="MONTHLY">MONTHLY</option>
                <option value="QUARTERLY">QUARTERLY</option>
              </select>
            </div>
            <div className="col-span-6 md:col-span-3 space-y-1">
              <label className="text-[9px] font-bold uppercase opacity-60">Asset_Anchor</label>
              <select 
                className="w-full border-2 border-black p-3 text-xs focus:outline-none appearance-none bg-white font-bold"
                value={newTask.assetId}
                onChange={e => setNewTask({...newTask, assetId: e.target.value})}
              >
                {assets.map(a => <option key={a.id} value={a.id}>{a.name}</option>)}
              </select>
            </div>
            <div className="col-span-12 pt-2">
              <button type="submit" className="w-full bg-black text-white py-3 text-[11px] font-black uppercase hover:bg-white hover:text-black border-4 border-black transition-all">
                INJECT_INTO_RELIABILITY_MESH
              </button>
            </div>
          </form>
        )}

        <div className="bg-white border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] overflow-hidden flex flex-col flex-1">
          <div className="p-4 border-b-2 border-black bg-black text-white flex justify-between items-center">
            <span className="text-xs font-bold tracking-[0.2em] uppercase italic">
              {activeTab === 'TASKS' ? 'Asset Maintenance Registry // Active Cadence' : 'Immutable History // Chain of Reliability'}
            </span>
            {activeTab === 'TASKS' && (
              <button 
                onClick={() => setShowAddForm(true)}
                className="text-[9px] border-2 border-white px-4 py-1 font-black hover:bg-white hover:text-black transition-all uppercase"
              >
                INITIATE_TASK
              </button>
            )}
          </div>
          
          <div className="flex-1 overflow-auto">
            {activeTab === 'TASKS' ? (
              <table className="w-full text-left border-collapse min-w-[700px]">
                <thead>
                  <tr className="bg-gray-100 border-b-2 border-black text-[10px] uppercase font-black tracking-widest">
                    <th className="p-3 border-r-2 border-black">Logic_UID</th>
                    <th className="p-3 border-r-2 border-black">Anchor // Target</th>
                    <th className="p-3 border-r-2 border-black text-center">Frequency</th>
                    <th className="p-3 border-r-2 border-black">Temporal_Due</th>
                    <th className="p-3 border-r-2 border-black">Priority</th>
                    <th className="p-3 text-center">Execution_Gate</th>
                  </tr>
                </thead>
                <tbody className="mono text-[11px]">
                  {tasks.map((task) => {
                    const isOverdue = new Date(task.nextDue) < new Date();
                    return (
                      <tr key={task.id} className="border-b-2 border-black hover:bg-gray-50 transition-colors group">
                        <td className="p-3 border-r-2 border-black font-black">
                          {task.id}
                          <div className="text-[8px] opacity-40 font-normal mt-1 uppercase leading-tight">{task.description}</div>
                        </td>
                        <td className="p-3 border-r-2 border-black font-black uppercase">
                          {getAssetName(task.assetId)}
                          <div className="text-[8px] opacity-40 font-mono tracking-tighter mt-1">{task.assetId}</div>
                        </td>
                        <td className="p-3 border-r-2 border-black text-center font-bold">
                          <span className="bg-black text-white px-2 py-0.5 text-[9px]">{task.frequency}</span>
                        </td>
                        <td className="p-3 border-r-2 border-black font-black">
                          <div className={isOverdue ? "text-red-500 underline decoration-2 animate-pulse" : "text-black"}>
                            {task.nextDue}
                          </div>
                          <div className="text-[8px] opacity-40">LAST: {task.lastPerformed}</div>
                        </td>
                        <td className="p-3 border-r-2 border-black">
                          <div className={`px-2 py-0.5 border-2 border-black font-black text-[9px] text-center ${task.priority === 'CRITICAL' ? 'bg-red-600 text-white animate-pulse' : 'bg-white'}`}>
                            {task.priority}
                          </div>
                        </td>
                        <td className="p-3">
                          <button 
                            onClick={() => handlePerformTask(task.id)}
                            className={`w-full py-2 text-[9px] font-black uppercase border-2 transition-all shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] active:shadow-none active:translate-x-0.5 active:translate-y-0.5 ${isOverdue ? 'bg-red-500 text-white border-black' : 'bg-white text-black border-black hover:bg-black hover:text-white'}`}
                          >
                            RUN_PROCEDURE
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            ) : (
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-gray-100 border-b-2 border-black text-[10px] uppercase font-black tracking-widest">
                    <th className="p-3 border-r-2 border-black">Audit_UID</th>
                    <th className="p-3 border-r-2 border-black">Task_Ref</th>
                    <th className="p-3 border-r-2 border-black">Time_Performed</th>
                    <th className="p-3 border-r-2 border-black">Logic_Principal</th>
                    <th className="p-3">Integrity_Notes</th>
                  </tr>
                </thead>
                <tbody className="mono text-[11px]">
                  {history.map((record) => (
                    <tr key={record.id} className="border-b-2 border-black hover:bg-gray-50 transition-colors">
                      <td className="p-3 border-r-2 border-black font-bold uppercase">{record.id}</td>
                      <td className="p-3 border-r-2 border-black font-black">{record.taskId}</td>
                      <td className="p-3 border-r-2 border-black">{record.performedAt}</td>
                      <td className="p-3 border-r-2 border-black font-bold">{record.performedBy}</td>
                      <td className="p-3 text-[10px] italic opacity-60">{record.notes}</td>
                    </tr>
                  ))}
                  {history.length === 0 && (
                    <tr>
                      <td colSpan={5} className="p-8 text-center text-[10px] font-black opacity-30 uppercase tracking-widest">No history recorded in current session</td>
                    </tr>
                  )}
                </tbody>
              </table>
            )}
          </div>
          
          <div className="p-4 bg-gray-50 border-t-2 border-black shrink-0">
             <span className="text-[10px] font-bold tracking-widest uppercase mb-4 block opacity-60 italic">30-Day Reliability Forecast heat-map</span>
             <div className="flex gap-1 h-12">
               {[...Array(30)].map((_, i) => {
                 const d = new Date(); d.setDate(d.getDate() + i);
                 const dateStr = d.toISOString().split('T')[0];
                 const dueTasks = tasks.filter(t => t.nextDue === dateStr && t.status === 'ACTIVE');
                 const hasCritical = dueTasks.some(t => t.priority === 'CRITICAL');
                 return (
                   <div 
                     key={i} 
                     className={`flex-1 border border-black/20 relative group transition-all ${i % 7 >= 5 ? 'bg-gray-200' : 'bg-white'}`}
                   >
                     {dueTasks.length > 0 && (
                       <div 
                         className={`absolute inset-0.5 border border-black ${hasCritical ? 'bg-red-500 animate-pulse' : 'bg-black'}`}
                         title={`${dueTasks.length} planned for ${dateStr}`}
                       ></div>
                     )}
                     <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-100 flex items-center justify-center pointer-events-none transition-opacity">
                        <span className="text-[6px] font-black">{d.getDate()}</span>
                     </div>
                   </div>
                 );
               })}
             </div>
             <div className="flex justify-between mt-2 text-[8px] mono font-black opacity-40 uppercase">
               <span>T_ZERO</span>
               <div className="flex gap-4">
                 <span className="flex items-center gap-1"><div className="w-2 h-2 bg-black"></div> NOMINAL</span>
                 <span className="flex items-center gap-1"><div className="w-2 h-2 bg-red-600 animate-pulse"></div> CRITICAL_LIMIT</span>
               </div>
               <span>T_30_DAYS</span>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};
