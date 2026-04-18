import { useState } from "react";

const Toggle=()=> {
    const [isVisible,setisVisible] = useState(true);

    return(
        <div>
            <button onClick={() =>setlsVisible(!isVisible)}>Toggle</button>
            {isVisible && <h2>Visible Content</h2>}
        </div>
    );
};

export default Toggle;
