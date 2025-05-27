import React, { useState, useEffect, useMemo } from "react";
import { AccessAlarm, Alarm, Coffee, Work, Notifications, Close, Delete, Refresh } from '@mui/icons-material';

import dayjs from "dayjs";

// API Configuration
const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000/api';

const apiConfig = {
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  }
};

// Transform Laravel API data to component format
const transformApiDataToShifts = (apiData) => {
  const shifts = {};
  
  apiData.forEach(staff => {
    staff.dates.forEach(dateObj => {
      Object.entries(dateObj).forEach(([date, shiftsArray]) => {
        const formattedDate = dayjs(date, 'DD-MM-YY').format('YYYY-MM-DD');
        const key = `${staff.name}-${formattedDate}`;
        
        shifts[key] = shiftsArray.map((shift, index) => ({
          id: `shift-${staff.name}-${formattedDate}-${index}`,
          time: shift.shift_time,
          role: shift.role || "Staff",
          published: shift.published,
          break_time: shift.break_time || 0,
          notes: shift.notes || ""
        }));
      });
    });
  });
  
  return shifts;
};

// Transform component data back to Laravel API format
const transformShiftsToApiData = (shifts, teamMembers) => {
  return teamMembers.map(member => ({
    name: member.name,
    dates: Object.entries(shifts)
      .filter(([key]) => key.startsWith(`${member.name}-`))
      .reduce((acc, [key, shiftsArray]) => {
        const date = key.split('-').slice(1).join('-');
        const formattedDate = dayjs(date).format('DD-MM-YY');
        
        if (shiftsArray.length > 0) {
          acc.push({
            [formattedDate]: shiftsArray.map(shift => ({
              shift_time: shift.time,
              published: shift.published,
              role: shift.role,
              break_time: shift.break_time,
              notes: shift.notes
            }))
          });
        }
        
        return acc;
      }, [])
  }));
};

const RotaPlanner = () => {
  const [view, setView] = useState("week");
  const [selectedDate, setSelectedDate] = useState(null);
  const [openDialog, setOpenDialog] = useState(false);
  const [shifts, setShifts] = useState({});
  const [teamMembers, setTeamMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);
  const [draggedItem, setDraggedItem] = useState(null);
  
  // Form state
  const [selectedMember, setSelectedMember] = useState("");
  const [shiftTime, setShiftTime] = useState("09:00-17:00");
  const [breakTime, setBreakTime] = useState(0);
  const [role, setRole] = useState("");
  const [publishShift, setPublishShift] = useState(false);
  const [note, setNote] = useState("");

  // Calculate date range based on view
  const days = useMemo(() => {
    const startOfWeek = dayjs().startOf("week");
    const daysCount = view === "week" ? 7 : 30;
    return [...Array(daysCount)].map((_, i) => startOfWeek.add(i, "day"));
  }, [view]);

  // Fetch data from Laravel API
  const fetchShiftData = async () => {
    try {
      setLoading(true);
      const response = await fetch(`${apiConfig.baseURL}/shifts`, {
        headers: apiConfig.headers
      });
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      
      if (data.status === 'success') {
        // Extract unique team members
        const members = data.data.map((staff, index) => ({
          id: index + 1,
          name: staff.name
        }));
        
        setTeamMembers(members);
        setShifts(transformApiDataToShifts(data.data));
      } else {
        throw new Error(data.message || 'Failed to fetch data');
      }
    } catch (err) {
      setError(`Failed to load shift data: ${err.message}`);
      console.error('API Error:', err);
      
      // Fallback to demo data if API fails
      const demoMembers = [
        { id: 1, name: "nashed" },
        { id: 2, name: "shoriful" },
        { id: 3, name: "sultanul" },
      ];
      setTeamMembers(demoMembers);
      setShifts({
        "nashed-2025-05-25": [
          { id: "demo-1", time: "09:00-17:00", role: "Manager", published: true, break_time: 30, notes: "" }
        ],
        "shoriful-2025-05-25": [
          { id: "demo-2", time: "13:00-21:00", role: "Staff", published: false, break_time: 15, notes: "" }
        ]
      });
    } finally {
      setLoading(false);
    }
  };

  // Save shifts to Laravel API
  const saveShiftsToApi = async (updatedShifts) => {
    try {
      setSaving(true);
      const apiData = transformShiftsToApiData(updatedShifts, teamMembers);
      
      const response = await fetch(`${apiConfig.baseURL}/shifts`, {
        method: 'POST',
        headers: apiConfig.headers,
        body: JSON.stringify({ data: apiData })
      });
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const result = await response.json();
      
      if (result.status === 'success') {
        setSuccess(true);
        setTimeout(() => setSuccess(false), 3000);
      } else {
        throw new Error(result.message || 'Failed to save data');
      }
    } catch (err) {
      setError(`Failed to save shifts: ${err.message}`);
      console.error('Save Error:', err);
    } finally {
      setSaving(false);
    }
  };

  useEffect(() => {
    fetchShiftData();
  }, []);

  const handleOpenDialog = (memberId, date) => {
    const member = teamMembers.find(m => m.id == memberId);
    setSelectedDate({ memberId, date, memberName: member?.name });
    setSelectedMember(member?.name || "");
    setShiftTime("09:00-17:00");
    setBreakTime(0);
    setRole("");
    setPublishShift(false);
    setNote("");
    setOpenDialog(true);
  };

  const handleAddShift = async () => {
    if (!selectedMember || !selectedDate) return;
    
    const id = `shift-${Date.now()}`;
    const key = `${selectedMember}-${selectedDate.date}`;
    const newShift = {
      id,
      time: shiftTime,
      role: role || "Staff",
      published: publishShift,
      break_time: breakTime,
      notes: note
    };
    
    const updatedShifts = {
      ...shifts,
      [key]: [...(shifts[key] || []), newShift]
    };
    
    setShifts(updatedShifts);
    setOpenDialog(false);
    
    // Auto-save to API
    await saveShiftsToApi(updatedShifts);
  };

  const handleDeleteShift = async (shiftId, memberName, date) => {
    const key = `${memberName}-${date}`;
    const updatedShifts = {
      ...shifts,
      [key]: (shifts[key] || []).filter(shift => shift.id !== shiftId)
    };
    
    setShifts(updatedShifts);
    await saveShiftsToApi(updatedShifts);
  };

  // Simple drag and drop handlers
  const handleDragStart = (e, shift, sourceKey) => {
    setDraggedItem({ shift, sourceKey });
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  };

  const handleDrop = async (e, targetMemberName, targetDate) => {
    e.preventDefault();
    
    if (!draggedItem) return;
    
    const targetKey = `${targetMemberName}-${targetDate}`;
    
    // Remove from source
    const sourceShifts = [...(shifts[draggedItem.sourceKey] || [])];
    const shiftIndex = sourceShifts.findIndex(s => s.id === draggedItem.shift.id);
    if (shiftIndex > -1) {
      sourceShifts.splice(shiftIndex, 1);
    }
    
    // Add to target
    const targetShifts = [...(shifts[targetKey] || [])];
    targetShifts.push(draggedItem.shift);
    
    const updatedShifts = {
      ...shifts,
      [draggedItem.sourceKey]: sourceShifts,
      [targetKey]: targetShifts
    };
    
    setShifts(updatedShifts);
    setDraggedItem(null);
    
    // Auto-save to API
    await saveShiftsToApi(updatedShifts);
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
        <span className="ml-4">Loading shift data...</span>
      </div>
    );
  }

  return (
    <div className="p-24 m-24">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800">Rota Planner</h2>
        <div className="flex items-center space-x-4">
          <button
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              view === "week" 
                ? "bg-blue-600 text-white shadow-md" 
                : "bg-gray-200 hover:bg-gray-300 text-gray-700"
            }`}
            onClick={() => setView("week")}
          >
            Week View
          </button>
          <button
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              view === "month" 
                ? "bg-blue-600 text-white shadow-md" 
                : "bg-gray-200 hover:bg-gray-300 text-gray-700"
            }`}
            onClick={() => setView("month")}
          >
            Month View
          </button>
          <button
            onClick={fetchShiftData}
            className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors flex items-center space-x-2"
            disabled={loading}
          >
            <Refresh size={16} />
            <span>Refresh</span>
          </button>
        </div>
      </div>

      {/* Error/Success Messages */}
      {error && (
        <div className="mb-4 p-4 bg-red-100 border border-red-400 text-red-700 rounded-lg">
          {error}
          <button onClick={() => setError(null)} className="float-right">
            <Close size={16} />
          </button>
        </div>
      )}

      {success && (
        <div className="mb-4 p-4 bg-green-100 border border-green-400 text-green-700 rounded-lg">
          Shifts saved successfully!
        </div>
      )}

      {/* Main Grid */}
      <div className="bg-white rounded-lg shadow-lg overflow-hidden border">
        <div className="grid grid-cols-[200px_1fr]">
          {/* Team Members Sidebar */}
          <div className="bg-gray-50 border-r">
            <div className="py-4 px-4 font-semibold border-b bg-gray-100 text-gray-800">
              Team Members
            </div>
            {teamMembers.map((member, index) => (
              <div key={index} className="py-6 px-4 font-medium border-b text-gray-700 hover:bg-gray-100 transition-colors">
                {member.name}
              </div>
            ))}
          </div>

          {/* Schedule Grid */}
          <div className="overflow-auto">
            {/* Date Headers */}
            <div
              className="grid border-b bg-gray-100"
              style={{
                gridTemplateColumns: `repeat(${days.length}, minmax(180px, 1fr))`,
              }}
            >
              {days.map((day) => (
                <div
                  key={day.format("YYYY-MM-DD")}
                  className="text-center font-semibold border-r p-4 text-gray-800"
                >
                  <div className="text-sm">{day.format("dddd")}</div>
                  <div className="text-lg">{day.format("DD")}</div>
                  <div className="text-xs text-gray-600">{day.format("MMM YYYY")}</div>
                </div>
              ))}
            </div>

            {/* Shift Cells */}
            {teamMembers.map((member) => (
              <div
                key={member.id}
                className="grid border-b"
                style={{
                  gridTemplateColumns: `repeat(${days.length}, minmax(180px, 1fr))`,
                }}
              >
                {days.map((day) => {
                  const key = `${member.name}-${day.format("YYYY-MM-DD")}`;
                  const dayShifts = shifts[key] || [];
                  
                  return (
                    <div
                      key={key}
                      className="border-r min-h-[120px] p-3 relative cursor-pointer hover:bg-blue-50 transition-colors"
                      onClick={() => handleOpenDialog(member.id, day.format("YYYY-MM-DD"))}
                      onDragOver={handleDragOver}
                      onDrop={(e) => handleDrop(e, member.name, day.format("YYYY-MM-DD"))}
                    >
                      {dayShifts.map((shift, index) => (
                        <div
                          key={shift.id}
                          draggable
                          onDragStart={(e) => handleDragStart(e, shift, key)}
                          className={`rounded-lg px-3 py-2 mb-2 text-sm cursor-move relative group shadow-sm transition-all hover:shadow-md ${
                            shift.published 
                              ? "bg-green-100 border-2 border-green-300 text-green-800" 
                              : "bg-yellow-100 border-2 border-yellow-300 text-yellow-800"
                          }`}
                        >
                          <div className="flex justify-between items-start">
                            <div className="flex-1">
                              <div className="font-semibold flex items-center">
                                <AccessAlarm size={12} className="mr-1" />
                                {shift.time}
                              </div>
                              <div className="text-xs mt-1 flex items-center">
                                <Work size={10} className="mr-1" />
                                {shift.role}
                              </div>
                              {shift.break_time > 0 && (
                                <div className="text-xs mt-1 flex items-center">
                                  <Coffee size={10} className="mr-1" />
                                  {shift.break_time}min break
                                </div>
                              )}
                              {shift.published && (
                                <div className="text-xs mt-1 flex items-center text-green-600">
                                  <Notifications size={10} className="mr-1" />
                                  Published
                                </div>
                              )}
                            </div>
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                handleDeleteShift(shift.id, member.name, day.format("YYYY-MM-DD"));
                              }}
                              className="opacity-0 group-hover:opacity-100 transition-opacity bg-red-500 hover:bg-red-600 text-white rounded-full p-1"
                            >
                              <Delete size={12} />
                            </button>
                          </div>
                          {shift.notes && (
                            <div className="text-xs mt-2 p-2 bg-white bg-opacity-50 rounded italic">
                              {shift.notes}
                            </div>
                          )}
                        </div>
                      ))}
                      {dayShifts.length === 0 && (
                        <div className="text-gray-400 text-xs text-center mt-12 italic">
                          Click to add shift
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Add Shift Dialog */}
      {openDialog && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 space-y-6">
              {/* Header */}
              <div className="flex items-center justify-between border-b pb-4">
                <h3 className="text-xl font-semibold text-gray-800">
                  Add Shift - {selectedDate?.memberName}
                </h3>
                <div className="text-sm text-gray-600">
                  {dayjs(selectedDate?.date).format('dddd, DD MMMM YYYY')}
                </div>
                <button
                  onClick={() => setOpenDialog(false)}
                  className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                >
                  <Close size={20} />
                </button>
              </div>

              {/* Team Member Select */}
              <div>
                <label className="block text-sm font-medium mb-2 text-gray-700">Assign to</label>
                <select 
                  value={selectedMember}
                  onChange={(e) => setSelectedMember(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  {teamMembers.map((member, index) => (
                    <option key={index} value={member.name}>{member.name}</option>
                  ))}
                </select>
              </div>

              {/* Time & Break */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2 text-gray-700">
                    <AccessAlarm className="inline mr-2" size={16} />
                    Shift Time
                  </label>
                  <input
                    type="text"
                    value={shiftTime}
                    onChange={(e) => setShiftTime(e.target.value)}
                    placeholder="e.g. 09:00-17:00"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2 text-gray-700">
                    <Coffee className="inline mr-2" size={16} />
                    Break Time (minutes)
                  </label>
                  <input
                    type="number"
                    value={breakTime}
                    onChange={(e) => setBreakTime(parseInt(e.target.value) || 0)}
                    min={0}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>

              {/* Role */}
              <div>
                <label className="block text-sm font-medium mb-2 text-gray-700">
                  <Work className="inline mr-2" size={16} />
                  Role
                </label>
                <input
                  type="text"
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  placeholder="e.g. Manager, Cashier, Server, etc."
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              {/* Publish Toggle */}
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <Notifications className="text-blue-600" size={20} />
                  <div>
                    <div className="font-medium text-gray-800">Publish shift</div>
                    <div className="text-sm text-gray-600">Send notification to team member</div>
                  </div>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={publishShift}
                    onChange={(e) => setPublishShift(e.target.checked)}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                </label>
              </div>

              {/* Notes */}
              <div>
                <label className="block text-sm font-medium mb-2 text-gray-700">
                  Shift notes (optional)
                </label>
                <textarea
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  maxLength={1500}
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 resize-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  rows={4}
                  placeholder="Additional notes for this shift..."
                />
                <div className="text-sm text-gray-500 text-right mt-1">
                  {note.length} / 1500 characters
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex justify-end space-x-3 pt-4 border-t">
                <button
                  onClick={() => setOpenDialog(false)}
                  className="px-6 py-3 text-gray-700 bg-gray-200 rounded-lg hover:bg-gray-300 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleAddShift}
                  disabled={saving || !selectedMember}
                  className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center space-x-2"
                >
                  {saving ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                      <span>Saving...</span>
                    </>
                  ) : (
                    <span>Save Shift</span>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Loading Overlay */}
      {saving && (
        <div className="fixed inset-0 bg-black bg-opacity-30 flex items-center justify-center z-40">
          <div className="bg-white p-6 rounded-lg shadow-xl flex items-center space-x-4">
            <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600"></div>
            <span className="text-gray-700">Saving changes...</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default RotaPlanner;