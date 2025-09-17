import { useState ,useEffect } from "react";
 const useWindoSize = ()=> {
    const[windowSize,setWindowsize] =useState({
        width: undefined,
        height :undefined
    });


    useEffect(()=>{
        const handleResize =()=>{
            setWindowsize({
                width:window.innerWidth,
                height: window.innerHeight
            });
        }

        handleResize();
        window.addEventListener("resize",handleResize);
        return() =>window.removeEventListener("resize",handleResize);
    } ,[])
    return windowSize;

 }
 export default useWindoSize;