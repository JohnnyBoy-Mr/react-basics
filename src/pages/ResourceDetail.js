import React from 'react'
import { useParams } from 'react-router-dom';
import { useGetResource } from '../actions/index';

const ResourceDetail = () => {
  const { id } = useParams();
  const { resource, loading, error } = useGetResource(id);

  if(loading){
    return "Resource getting loaded"
  }

  if(error){
    return "Resource canont be loaded"
  }

  return (
      <div className="card">
          <div className="card-header">
          {resource.title}
          </div>
          <div className="card-body">
          <blockquote className="blockquote mb-0">
              <p>{resource.description}</p>
              <footer className="text-muted mb-2">{resource.type}</footer>
          </blockquote>
          <a href={resource.link} target="_blank" rel="noopener noreferrer">
            See resource link
          </a>
          </div>
      </div>
    )
}

export default ResourceDetail