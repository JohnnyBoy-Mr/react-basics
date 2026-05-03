import React from 'react';
import ResourceForm from './ResourceForm';
import withAlert from '../hoc/withAlert';
import { updateResourceApi } from '../actions/index';



const ResourceUpdate = ({
    resource, 
    onResourceUpdate, 
    displayAlert, 
    alert
}) => {
    
    const updateResource = async (resourceData) => {
        try {
            const updatedResource = await updateResourceApi(resource._id, resourceData);
            onResourceUpdate(updatedResource);
            displayAlert("success", "Resource updated successfully");
        } catch (error) {
            console.log(error);
            displayAlert("error", error);
        }
    }

    if(!resource?._id){
        return "Update resource is not available"
    }

    return (
          <ResourceForm
          alert={alert}
          onSubmit={updateResource}
          resource={resource} />
    )
}

export default withAlert(ResourceUpdate);