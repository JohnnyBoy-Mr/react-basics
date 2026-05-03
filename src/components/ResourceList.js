import React from 'react';
import { useSettings } from '../context/SettingsProvider';



// 1. Create state with initial resources
// 2. Iterate resources
// 3. Display resources information


const ResourceList = ({resources, onItemClick, isActiveId}) => {
    const {settings} = useSettings();
    return (
        <ul className={`list-group mb-3 resource-list  ${settings?.theme}`}>
          {resources.map(resource =>
            <li 
            key={resource._id}
            onClick={() => {onItemClick(resource)}} 
            className={`${isActiveId === resource._id ? "is-active" : ""} resource-list-item list-group-item d-flex justify-content-between lh-condensed`}
            >
              <div>
                <h6 className="my-0">{resource.title}</h6>
                <small className="text-muted">{resource.description}</small>
              </div>
              <span className="text-muted">{resource.type}</span>
            </li>
          )}
        </ul>
    )
}

export default ResourceList;