// import { useEffect,useState } from "react"
// import { toast } from "react-toastify"

// const useFetchData = (url) => {
//     const [data,setData]=useState([])
//     const [loading,setLoading]=useState(false)
//     const [error,setError]=useState(null)

//     useEffect(()=>{
//         const fetchData=async()=>{
//             setLoading(true)
            
//             try {
//               const token = localStorage.getItem("token");
//                 const res=await fetch(url,{
//                     headers:{Authorization: `Bearer ${token}`}
//                 })
//                 console.log(localStorage.getItem("token"));

//                 const result=await res.json()
//                 if(!res.ok){
//                     throw new Error(result.message + 'Error')
//                 }
//                 setData(result.data)              
//                 setLoading(false)
//             } catch (err) {
//                 setLoading(false)
//                 setError(err.message)
                
//             }
//         }
//         fetchData()
//     },[url])

//   return (
//     {data,loading,error}
//   )
//}

//export default useFetchData

import { useEffect, useState } from "react";

const useFetchData = (url) => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);

      try {
        const token = localStorage.getItem("token");

        const res = await fetch(url, {
          headers: token
            ? { Authorization: `Bearer ${token}` }
            : {},
        });

        const result = await res.json();

        if (!res.ok) {
          throw new Error(result.message);
        }

        setData(result.data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [url]);

  return { data, loading, error };
};

export default useFetchData;