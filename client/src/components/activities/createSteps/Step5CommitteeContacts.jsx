import { useState } from 'react';
import { Users, Plus, X, Mail, Phone } from 'lucide-react';

const ROLES = [
  'Food Coordinator',
  'Logistics Manager',
  'Program Director',
  'Budget Manager',
  'Registration Coordinator',
  'Decorations Lead',
  'Activities Coordinator',
  'Custom Role'
];

const COMMUNICATION_METHODS = [
  'In-app messaging',
  'Email updates',
  'Group chat',
  'Phone tree'
];

const Step5CommitteeContacts = ({ formData, updateFormData }) => {
  const handleCommitteeChange = (field, value) => {
    const committee = formData.committee || {};
    updateFormData({ committee: { ...committee, [field]: value } });
  };

  const addMember = () => {
    const committee = formData.committee || {};
    const members = committee.members || [];
    handleCommitteeChange('members', [...members, {
      user: null,
      role: '',
      contactPreference: 'Both'
    }]);
  };

  const updateMember = (index, field, value) => {
    const committee = formData.committee || {};
    const members = [...(committee.members || [])];
    members[index] = { ...members[index], [field]: value };
    handleCommitteeChange('members', members);
  };

  const removeMember = (index) => {
    const committee = formData.committee || {};
    const members = [...(committee.members || [])];
    members.splice(index, 1);
    handleCommitteeChange('members', members);
  };

  const addTask = () => {
    const tasks = formData.tasks || [];
    updateFormData({
      tasks: [...tasks, {
        title: '',
        description: '',
        assignedTo: null,
        dueDate: null,
        priority: 'Medium',
        status: 'Not Started'
      }]
    });
  };

  const updateTask = (index, field, value) => {
    const tasks = [...(formData.tasks || [])];
    tasks[index] = { ...tasks[index], [field]: value };
    updateFormData({ tasks });
  };

  const removeTask = (index) => {
    const tasks = [...(formData.tasks || [])];
    tasks.splice(index, 1);
    updateFormData({ tasks });
  };

  const toggleCommunicationMethod = (method) => {
    const committee = formData.committee || {};
    const methods = committee.communicationMethods || [];
    if (methods.includes(method)) {
      handleCommitteeChange('communicationMethods', methods.filter(m => m !== method));
    } else {
      handleCommitteeChange('communicationMethods', [...methods, method]);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-light text-navy mb-2">Committee & Contacts</h2>
        <p className="text-sm text-gray-600">
          Assign committee members, define roles, and establish communication
        </p>
      </div>

      {/* Committee Chair */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          <Users className="inline w-4 h-4 mr-1" />
          Committee Chairperson <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          value={formData.committee?.chair || ''}
          onChange={(e) => handleCommitteeChange('chair', e.target.value)}
          placeholder="Search for committee chair..."
          className="input w-full"
        />
        <p className="text-xs text-gray-500 mt-1">
          Chair receives all notifications and has edit access
        </p>
      </div>

      {/* Committee Members */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Committee Members <span className="text-gray-500">(Optional but Recommended)</span>
        </label>
        <div className="space-y-3">
          {(formData.committee?.members || []).map((member, index) => (
            <div key={index} className="p-4 border border-gray-200 rounded-lg">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="text"
                  value={member.user || ''}
                  onChange={(e) => updateMember(index, 'user', e.target.value)}
                  placeholder="Member name..."
                  className="input"
                />
                <select
                  value={member.role || ''}
                  onChange={(e) => updateMember(index, 'role', e.target.value)}
                  className="input"
                >
                  <option value="">Select role...</option>
                  {ROLES.map(role => (
                    <option key={role} value={role}>{role}</option>
                  ))}
                </select>
              </div>
              <div className="mt-3 flex items-center justify-between">
                <div className="flex items-center space-x-4 text-sm">
                  <label className="flex items-center">
                    <input
                      type="radio"
                      checked={member.contactPreference === 'Email'}
                      onChange={() => updateMember(index, 'contactPreference', 'Email')}
                      className="mr-1"
                    />
                    <Mail className="w-4 h-4 mr-1" />
                    Email
                  </label>
                  <label className="flex items-center">
                    <input
                      type="radio"
                      checked={member.contactPreference === 'Phone'}
                      onChange={() => updateMember(index, 'contactPreference', 'Phone')}
                      className="mr-1"
                    />
                    <Phone className="w-4 h-4 mr-1" />
                    Phone
                  </label>
                  <label className="flex items-center">
                    <input
                      type="radio"
                      checked={member.contactPreference === 'Both'}
                      onChange={() => updateMember(index, 'contactPreference', 'Both')}
                      className="mr-1"
                    />
                    Both
                  </label>
                </div>
                <button
                  onClick={() => removeMember(index)}
                  className="text-red-600 hover:bg-red-50 p-1 rounded"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
        <button
          onClick={addMember}
          className="btn-tertiary mt-3"
        >
          <Plus className="w-4 h-4 mr-1" />
          Add Committee Member
        </button>
      </div>

      {/* Task Assignments */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Task Assignments <span className="text-gray-500">(Optional)</span>
        </label>
        <div className="space-y-3">
          {(formData.tasks || []).map((task, index) => (
            <div key={index} className="p-4 border border-gray-200 rounded-lg">
              <input
                type="text"
                value={task.title || ''}
                onChange={(e) => updateTask(index, 'title', e.target.value)}
                placeholder="Task name..."
                maxLength={100}
                className="input w-full mb-2"
              />
              <textarea
                value={task.description || ''}
                onChange={(e) => updateTask(index, 'description', e.target.value)}
                placeholder="Description..."
                maxLength={200}
                rows={2}
                className="input w-full resize-none mb-2"
              />
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                <input
                  type="date"
                  value={task.dueDate || ''}
                  onChange={(e) => updateTask(index, 'dueDate', e.target.value)}
                  className="input"
                />
                <select
                  value={task.priority || 'Medium'}
                  onChange={(e) => updateTask(index, 'priority', e.target.value)}
                  className="input"
                >
                  <option value="Low">Low Priority</option>
                  <option value="Medium">Medium Priority</option>
                  <option value="High">High Priority</option>
                </select>
                <button
                  onClick={() => removeTask(index)}
                  className="btn-secondary text-red-600"
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>
        <button
          onClick={addTask}
          className="btn-tertiary mt-3"
        >
          <Plus className="w-4 h-4 mr-1" />
          Add Task
        </button>
      </div>

      {/* Communication Preferences */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          How should this committee communicate? <span className="text-gray-500">(Optional)</span>
        </label>
        <div className="space-y-2">
          {COMMUNICATION_METHODS.map(method => (
            <label key={method} className="flex items-center">
              <input
                type="checkbox"
                checked={(formData.committee?.communicationMethods || []).includes(method)}
                onChange={() => toggleCommunicationMethod(method)}
                className="mr-2"
              />
              <span className="text-sm text-gray-700">{method}</span>
            </label>
          ))}
        </div>
        
        {(formData.committee?.communicationMethods || []).includes('Group chat') && (
          <input
            type="url"
            value={formData.committee?.groupChatLink || ''}
            onChange={(e) => handleCommitteeChange('groupChatLink', e.target.value)}
            placeholder="Group chat link (optional)"
            className="input w-full mt-3"
          />
        )}
      </div>

      {/* Activity Permissions */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Who can view and edit this activity? <span className="text-gray-500">(Optional)</span>
        </label>
        <select
          value={formData.sharing?.viewPermissions || 'Committee Members Only'}
          onChange={(e) => {
            const sharing = formData.sharing || {};
            updateFormData({ sharing: { ...sharing, viewPermissions: e.target.value } });
          }}
          className="input w-full"
        >
          <option value="Committee Members Only">Committee Members Only (default)</option>
          <option value="All Organization Members">All Organization Members (view only)</option>
          <option value="Custom">Custom Permissions</option>
        </select>
      </div>
    </div>
  );
};

export default Step5CommitteeContacts;
