import React, {useState} from 'react';

const SettingsForm = ({onSubmit, settings: intialSettings}) => {

    const [settings, setSettings] = useState(intialSettings);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setSettings({...settings, [name]: value});
    }

    return (
        <form>
            <div className="mb-3">
              <label htmlFor="fontSize">Font Size</label>
              <input
              onChange={handleChange}
              value={settings.fontSize} 
              name="fontSize"
              type="text" 
              className="form-control form-control-lg mb-3"
              id="fontSize" 
              placeholder="17" />
            </div>
            <div className="mb-3">
              <label htmlFor="theme">Theme</label>
              <select
                onChange={handleChange}
                value={settings.theme}
                name="theme"
                className="form-control"
                id="theme">
                 <option value="dark">Dark</option>
                 <option value="light">Light</option>
              </select>
            </div>
            <button 
            onClick={() => onSubmit(settings)}
            className="btn btn-primary btn-lg btn-block" 
            type="button">Save</button>
        </form>
    )
}


export default SettingsForm;