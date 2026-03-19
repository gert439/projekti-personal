import React, { useState } from 'react';

const Settings = () => {
  const [settings, setSettings] = useState({
    emailNotifications: true,
    pushNotifications: false,
    darkMode: false,
    language: 'en'
  });

  const handleToggle = (key) => {
    setSettings({ ...settings, [key]: !settings[key] });
  };

  return (
    <div className="page-content">
      <h2>Settings</h2>
      
      <div style={{ maxWidth: '500px' }}>
        <div style={{ marginBottom: '20px' }}>
          <h3>Notifications</h3>
          <div style={{ marginTop: '10px' }}>
            <label style={{ display: 'flex', alignItems: 'center', marginBottom: '10px' }}>
              <input 
                type="checkbox" 
                checked={settings.emailNotifications}
                onChange={() => handleToggle('emailNotifications')}
                style={{ marginRight: '10px' }}
              />
              Email Notifications
            </label>
            
            <label style={{ display: 'flex', alignItems: 'center', marginBottom: '10px' }}>
              <input 
                type="checkbox" 
                checked={settings.pushNotifications}
                onChange={() => handleToggle('pushNotifications')}
                style={{ marginRight: '10px' }}
              />
              Push Notifications
            </label>
          </div>
        </div>

        <div style={{ marginBottom: '20px' }}>
          <h3>Appearance</h3>
          <label style={{ display: 'flex', alignItems: 'center', marginTop: '10px' }}>
            <input 
              type="checkbox" 
              checked={settings.darkMode}
              onChange={() => handleToggle('darkMode')}
              style={{ marginRight: '10px' }}
            />
            Dark Mode
          </label>
        </div>

        <div style={{ marginBottom: '20px' }}>
          <h3>Language</h3>
          <select 
            value={settings.language}
            onChange={(e) => setSettings({...settings, language: e.target.value})}
            style={{ 
              padding: '8px', 
              marginTop: '10px',
              width: '100%',
              borderRadius: '4px',
              border: '1px solid #ced4da'
            }}
          >
            <option value="en">English</option>
            <option value="sq">Shqip</option>
            <option value="es">Español</option>
          </select>
        </div>

        <button style={{
          padding: '10px 20px',
          background: '#007bff',
          color: 'white',
          border: 'none',
          borderRadius: '4px',
          cursor: 'pointer'
        }}>
          Save Settings
        </button>
      </div>
    </div>
  );
};

export default Settings;