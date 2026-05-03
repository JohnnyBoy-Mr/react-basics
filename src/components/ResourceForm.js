import React, { useState, useEffect } from 'react';

const Rescource_TYPES = [
  'video',
  'article',
  'blog',
  'podcast'
]

const BASE_RESOURCE = {
    title: "",
    description: "",
    link: "",
    type: "video"
}


const ResourceForm = ({resource, onSubmit, alert}) => {
    const [uResoruce, setUResource] = useState(resource || BASE_RESOURCE);

    useEffect(() => {
        resource?._id ? setUResource(resource) : setUResource(BASE_RESOURCE);
    }, [resource]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setUResource({...uResoruce, [name]: value});
    }

    const handleSubmit = (e) => {
        onSubmit(uResoruce);
    }
    
    return (
      <>
      {alert?.success && <div className="alert alert-success" >{alert?.success}</div>}
      {alert?.error && <div className="alert alert-danger" >{alert?.error}</div>}
        <form>
            <div className="mb-3">
              <label htmlFor="title">Title</label>
              <input
              onChange={handleChange}
              value={uResoruce.title} 
              name="title"
              type="text" 
              className="form-control form-control-lg mb-3"
              id="title" 
              placeholder="How to survive in mountains" />
            </div>
             <div className="mb-3">
              <label htmlFor="description">Description</label>
              <textarea
              onChange={handleChange}
              value={uResoruce.description}
              name="description"
              className="form-control" 
              id="description" 
              placeholder="Just some description"></textarea>
            </div>
            <div className="mb-3">
              <label htmlFor="resourceLink">Resource Link</label>
              <div className="input-group">
                <input
                onChange={handleChange}
                value={uResoruce.link}
                name="link"
                type="text" 
                className="form-control" 
                id="resourceLink" 
                placeholder="Username" />
              </div>
            <div className="mb-3">
              <label htmlFor="Type">Type</label>
              <select
                onChange={handleChange}
                value={uResoruce.type}
                name="type"
                className="form-control"
                id="type">
                  {Rescource_TYPES.map(type => <option key={type} value={type}>{type}</option>)}
              </select>
            </div>
            </div>
            <hr className="mb-4" />
            <button 
            onClick={handleSubmit}
            className="btn btn-primary btn-lg btn-block" 
            type="button">Submit</button>
        </form>
      </>     
    )
}

export default ResourceForm;