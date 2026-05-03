import React, { useState } from 'react';
import ResourceSearch from '../components/ResourceSearch';
import ResourceList from '../components/ResourceList';
import ResourceUpdate from '../components/ResourceUpdate';
import ResourceDetail from '../components/ResourceDetail';
import { useGetResources, deleteResourceApi, searchResourcesApi } from '../actions/index';
import SettingsModal from '../components/SettingsModal';

const ResourceHome = () => {
    const [selectedResource, setSelectedResource] = useState();
    const {resources, setResources, loading, refetchResources} = useGetResources();
    const [showDetail, setShowDetail] = useState(true);

    const findResourceIndex = (resource) => {
        return resources.findIndex(r => r._id === resource._id);
    }

    const searchResources =  (title) => {

        if(!title){
            refetchResources();
        }

        searchResourcesApi(title)
        .then(resources => {
            resources.length > 0 ? setSelectedResource(resources[0]) : setSelectedResource(null);
            setResources(resources)
        })
    }

    const mutateResourceList = (resource, task) => {
        const resourceIndex = findResourceIndex(resource);
        const copy = [...resources];
        if(task === "update"){
            copy[resourceIndex] = resource;
        }else {
            copy.splice(resourceIndex, 1);
        }
        return copy;
    }

    const hydrateResource = (updatedResource, task) => {
        const updatedResources = mutateResourceList(updatedResource, task);
        setResources(updatedResources);
        return updatedResources;
    }

    const handleResourceUpdate = (updatedResource) => {
        hydrateResource(updatedResource, "update");
        setSelectedResource(updatedResource);
    }

    const deleteResource = async () => {
        const isConfirmed = window.confirm("Are you sure you want to delete this resource?");

        if(isConfirmed){
            const deletedResource = await deleteResourceApi(activeResource?._id);
            const updatedResources = hydrateResource(deletedResource, "delete");
            setSelectedResource(updatedResources[0] || null);

            if(updatedResources.length === 0){
                setShowDetail(true);
            }

        }
    }


    const hasResources = resources && resources.length > 0;
    const activeResource = selectedResource || (hasResources &&resources[0]) || null;

    return (
        <div className="row">
            <div className="col-md-4 order-md-2 mb-4">
            <SettingsModal />
            <h4 className="d-flex justify-content-between align-items-center mb-3">
                <span className="text-muted">Your Resources</span>
                <span className="badge rounded-pill bg-secondary">{resources.length}</span>
            </h4>
            <ResourceSearch 
            onSearch={searchResources}
            />
            { loading ? 'Loading Resources...' :
                <ResourceList
                isActiveId={activeResource?._id} 
                resources={resources} 
                onItemClick={setSelectedResource} />
            }
            </div>
            <div className="col-md-8 order-md-1">
                <h4 className="mb-3">Resource {activeResource?._id}
                    { hasResources &&
                    <>
                        <button 
                        className={`btn btn-sm ms-2 me-2 ${showDetail ? "btn-warning" : "btn-primary"}`}
                        onClick={() => setShowDetail(!showDetail)}
                        >{showDetail ? "Edit" : "Detail" } </button>
                        <button 
                        onClick={deleteResource}
                        className='btn btn-sm btn-danger'
                        >Delete</button>
                    </>
                    }
                </h4>
                {showDetail ? 
                <ResourceDetail resource={activeResource} /> :
                <ResourceUpdate
                 onResourceUpdate={handleResourceUpdate}
                 resource={activeResource}
                 />}
            </div>
        </div>
    )
}

export default ResourceHome;