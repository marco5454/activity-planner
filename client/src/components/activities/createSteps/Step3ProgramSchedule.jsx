import { useState } from 'react';
import { Calendar as CalendarIcon, Plus, X, Upload, FileText } from 'lucide-react';

const Step3ProgramSchedule = ({ formData, updateFormData }) => {
  const handleProgramChange = (field, value) => {
    const program = formData.program || {};
    updateFormData({ program: { ...program, [field]: value } });
  };

  const addScheduleItem = () => {
    const program = formData.program || {};
    const schedule = program.schedule || [];
    handleProgramChange('schedule', [...schedule, {
      startTime: '',
      endTime: '',
      duration: 0,
      activityName: '',
      personResponsible: null,
      notes: '',
      segmentType: 'other'
    }]);
  };

  const updateScheduleItem = (index, field, value) => {
    const program = formData.program || {};
    const schedule = [...(program.schedule || [])];
    schedule[index] = { ...schedule[index], [field]: value };
    handleProgramChange('schedule', schedule);
  };

  const removeScheduleItem = (index) => {
    const program = formData.program || {};
    const schedule = [...(program.schedule || [])];
    schedule.splice(index, 1);
    handleProgramChange('schedule', schedule);
  };

  const addMaterial = () => {
    const program = formData.program || {};
    const materials = program.materials || [];
    handleProgramChange('materials', [...materials, {
      itemName: '',
      quantity: 1,
      unit: 'pieces',
      assignedTo: null,
      estimatedCost: 0,
      status: 'pending'
    }]);
  };

  const updateMaterial = (index, field, value) => {
    const program = formData.program || {};
    const materials = [...(program.materials || [])];
    materials[index] = { ...materials[index], [field]: value };
    handleProgramChange('materials', materials);
  };

  const removeMaterial = (index) => {
    const program = formData.program || {};
    const materials = [...(program.materials || [])];
    materials.splice(index, 1);
    handleProgramChange('materials', materials);
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-light text-navy mb-2">Program & Schedule</h2>
        <p className="text-sm text-gray-600">
          Detail your activity's program flow, schedule, and required materials
        </p>
      </div>

      {/* Program Overview */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Program Overview <span className="text-gray-500">(Optional)</span>
        </label>
        <textarea
          value={formData.program?.overview || ''}
          onChange={(e) => handleProgramChange('overview', e.target.value)}
          placeholder="Outline the flow of your activity..."
          maxLength={2000}
          rows={4}
          className="input w-full resize-none"
        />
        <p className="text-xs text-gray-500 mt-1">
          Describe the overall program structure ({(formData.program?.overview || '').length}/2000)
        </p>
      </div>

      {/* Activity Schedule */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Activity Schedule <span className="text-gray-500">(Optional)</span>
        </label>
        <div className="space-y-3">
          {(formData.program?.schedule || []).map((item, index) => (
            <div key={index} className="p-4 border border-gray-200 rounded-lg">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
                <input
                  type="time"
                  value={item.startTime || ''}
                  onChange={(e) => updateScheduleItem(index, 'startTime', e.target.value)}
                  placeholder="Start Time"
                  className="input"
                />
                <input
                  type="time"
                  value={item.endTime || ''}
                  onChange={(e) => updateScheduleItem(index, 'endTime', e.target.value)}
                  placeholder="End Time"
                  className="input"
                />
              </div>
              <input
                type="text"
                value={item.activityName || ''}
                onChange={(e) => updateScheduleItem(index, 'activityName', e.target.value)}
                placeholder="Activity/Segment Name"
                maxLength={100}
                className="input w-full mb-2"
              />
              <textarea
                value={item.notes || ''}
                onChange={(e) => updateScheduleItem(index, 'notes', e.target.value)}
                placeholder="Notes (optional)"
                maxLength={200}
                rows={2}
                className="input w-full resize-none"
              />
              <button
                onClick={() => removeScheduleItem(index)}
                className="mt-2 text-sm text-red-600 hover:text-red-700"
              >
                <X className="inline w-4 h-4 mr-1" />
                Remove
              </button>
            </div>
          ))}
        </div>
        <button
          onClick={addScheduleItem}
          className="btn-tertiary mt-3"
        >
          <Plus className="w-4 h-4 mr-1" />
          Add Schedule Item
        </button>
      </div>

      {/* Materials & Supplies */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Materials and Supplies Needed <span className="text-gray-500">(Optional)</span>
        </label>
        <div className="space-y-2">
          {(formData.program?.materials || []).map((material, index) => (
            <div key={index} className="flex items-center space-x-2 p-3 bg-gray-50 rounded-lg">
              <input
                type="text"
                value={material.itemName || ''}
                onChange={(e) => updateMaterial(index, 'itemName', e.target.value)}
                placeholder="Item name"
                className="input flex-1"
              />
              <input
                type="number"
                value={material.quantity || 1}
                onChange={(e) => updateMaterial(index, 'quantity', parseInt(e.target.value))}
                min="1"
                className="input w-20"
              />
              <button
                onClick={() => removeMaterial(index)}
                className="p-2 text-red-600 hover:bg-red-50 rounded"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          ))}
        </div>
        <button
          onClick={addMaterial}
          className="btn-tertiary mt-3"
        >
          <Plus className="w-4 h-4 mr-1" />
          Add Material
        </button>
      </div>

      {/* Document Upload */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Attach Program Documents <span className="text-gray-500">(Optional)</span>
        </label>
        <div
          className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-primary transition-colors"
          onDragOver={(e) => e.preventDefault()}
          onDrop={async (e) => {
            e.preventDefault();
            const files = Array.from(e.dataTransfer.files);
            if (!files.length) return;
            if (!formData.activityId && !activityId) {
              alert('Please save as draft first before uploading documents.');
              return;
            }
            const id = activityId || formData.activityId;
            try {
              const uploaded = await (await import('../../../services/activityService')).activityService.uploadDocuments(id, files);
              const program = formData.program || {};
              const documents = [...(program.documents || []), ...uploaded];
              updateFormData({ program: { ...program, documents } });
            } catch (err) {
              alert('Upload failed.');
            }
          }}
        >
          <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
          <p className="text-sm text-gray-600 mb-1">
            Drag and drop files here, or click to browse
          </p>
          <p className="text-xs text-gray-500">
            PDF, DOCX, XLSX, JPG, PNG (Max 5MB per file, 5 files max)
          </p>
          <input
            type="file"
            multiple
            accept=".pdf,.docx,.xlsx,.jpg,.jpeg,.png"
            className="hidden"
            id="program-documents"
            onChange={async (e) => {
              const files = Array.from(e.target.files || []);
              if (!files.length) return;
              if (!activityId) {
                alert('Please save as draft first before uploading documents.');
                return;
              }
              try {
                const uploaded = await (await import('../../../services/activityService')).activityService.uploadDocuments(activityId, files);
                const program = formData.program || {};
                const documents = [...(program.documents || []), ...uploaded];
                updateFormData({ program: { ...program, documents } });
                e.target.value = '';
              } catch (err) {
                alert('Upload failed.');
              }
            }}
          />
          <button
            className="btn-tertiary mt-3"
            onClick={() => document.getElementById('program-documents').click()}
          >
            Browse Files
          </button>
        </div>
        {(formData.program?.documents || []).length > 0 && (
          <div className="mt-3 space-y-2">
            {formData.program.documents.map((doc, index) => (
              <div key={index} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                <div className="flex items-center">
                  <FileText className="w-4 h-4 text-gray-400 mr-2" />
                  <span className="text-sm text-gray-700">{doc.fileName}</span>
                </div>
                <button
                  className="text-sm text-red-600 hover:text-red-700"
                  onClick={async () => {
                    try {
                      await (await import('../../../services/activityService')).activityService.deleteDocument(activityId, doc._id);
                      const program = formData.program || {};
                      const documents = (program.documents || []).filter((d, i) => i !== index);
                      updateFormData({ program: { ...program, documents } });
                    } catch {
                      alert('Failed to delete document');
                    }
                  }}
                >
                  Remove
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Step3ProgramSchedule;
