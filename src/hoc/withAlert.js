import React, { useState, useRef, useEffect } from 'react';

// hoc is a higher order component it takes a component and returns a new component

const initAlert = (alert) => {
    return {
        success: alert?.success,
        error: alert?.error
    }
}

const withAlert = (Component) => {
    return (props) => {
        const [alert, setAlert] = useState(initAlert());
        let settimeoutId = useRef(null);
        const resourceId = props?.resource?._id;

        const resetAlert = () => {
            setAlert(initAlert());
        }
        const resetTimeout = () => {
            settimeoutId.current && clearTimeout(settimeoutId);
        }

        useEffect(() => {
            resetAlert();
            resetTimeout();
            return () => {
                resetTimeout();
            }
        }, [resourceId]);

        const displayAlert = (type, message) => {
            const _alert = initAlert();
            _alert[type] = message;
            setAlert(_alert);
            settimeoutId.current = setTimeout(() => {
               resetAlert();
            }, 2000);
        }

        return (

            <Component
            displayAlert={displayAlert}
            alert={alert}
            {...props} 
            />
        )
    }
}

export default withAlert;