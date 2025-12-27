import { Users, Phone } from 'lucide-react';

const Step5CommitteeContacts = ({ formData, updateFormData }) => {
  const handleCommitteeChange = (field, value) => {
    const committee = formData.committee || {};
    updateFormData({ committee: { ...committee, [field]: value } });
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-light text-navy mb-2">Committee & Contacts</h2>
        <p className="text-sm text-gray-600">
          Keep it simple—who is the point person and how can we reach them?
        </p>
      </div>

      {/* Committee Chair */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          <Users className="inline w-4 h-4 mr-1" />
          Committee Chairperson <span className="text-gray-500">(optional)</span>
        </label>
        <input
          type="text"
          value={formData.committee?.chair || ''}
          onChange={(e) => handleCommitteeChange('chair', e.target.value)}
          placeholder="Name of chair or main contact"
          className="input w-full"
        />
      </div>

      {/* Contact Info */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          <Phone className="inline w-4 h-4 mr-1" />
          Contact Info <span className="text-gray-500">(optional)</span>
        </label>
        <input
          type="text"
          value={formData.committee?.contact || ''}
          onChange={(e) => handleCommitteeChange('contact', e.target.value)}
          placeholder="Phone number, email, or link"
          className="input w-full"
        />
        <p className="text-xs text-gray-500 mt-1">One way to reach the organizer is enough.</p>
      </div>

      {/* Activity Permissions */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Who can view and edit this activity? <span className="text-gray-500">(optional)</span>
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
