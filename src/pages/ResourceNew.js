import React from 'react'
import { useHistory } from 'react-router-dom';
import ResourceForm from '../components/ResourceForm';
import { createResourceApi } from '../actions/index';
import withAlert from '../hoc/withAlert';

const ResourceNew = ({ displayAlert, alert}) => {
  const router = useHistory();

  const createResource = async (resource) => {
      try {
        const { _id } = await createResourceApi(resource);
        router.push(`/resources/${_id}`);
      } catch (error) {
        displayAlert("error", error);
      }
  }

  return (
    <ResourceForm 
    onSubmit={createResource}
    alert={alert} />
  )
}

export default withAlert(ResourceNew);