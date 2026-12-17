import { useState } from 'react';

const Toggle = ()=>{
   const [isVisible, setIsVisible] = useState(false);

    const toggle = () => {
        setIsVisible(prev => !prev);
    };

    return (
        <>
        {isVisible ? <p>The button is ON</p> :<p>The button is OFF</p>}
        <button onClick={toggle}>
         {isVisible ? 'Turn OFF' : 'Turn ON'}
        </button>
           
        </>
       
        
    );
}

export default Toggle