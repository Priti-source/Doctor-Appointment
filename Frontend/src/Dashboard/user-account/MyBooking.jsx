import { useEffect } from "react"
import { BASE_URL } from "../../config"
import DoctorCard from "../../components/Doctor/DoctorCard";
import Error from "../../Error/Error";
import Loading from "../../Loader/Loading";
import useFetchData from "../../hooks/useFetchData";

/*const MyBooking = () => {
  const {appointments,loading,error}=useFetchData(`${BASE_URL}/users/appointments/my-appointments`)
  return (
    <div>
      {loading && !error && <Loading/>}
      {error && !loading &&<Error errMessage={error}/>}
      {!loading && !error &&(<div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {
          appointments.map(doctor=>(
            <DoctorCard doctor={doctor} key={doctor._id}/>
          ))
        }
        </div>
      )}
      {!loading && !error && appointments.length===0 && 
      <h2 className="mt-5 text-center leading-7 text-[20px] font-semibold
      text-primaryColor">You did not book any Doctor yet!</h2>}
    </div>
  )
}
  */
 const MyBooking = () => {
  const { data: appointments, loading, error } =
    useFetchData(`${BASE_URL}/users/appointments/my-appointments`);

  return (
    <div>
      {loading && !error && <Loading />}
      {error && !loading && <Error errMessage={error} />}

      {!loading && !error && appointments?.length > 0 && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {appointments.map(doctor => (
            <DoctorCard doctor={doctor} key={doctor._id} />
          ))}
        </div>
      )}

      {!loading && !error && appointments?.length === 0 && (
        <h2 className="mt-5 text-center leading-7 text-[20px] font-semibold text-primaryColor">
          You did not book any Doctor yet!
        </h2>
      )}
    </div>
  );
};


export default MyBooking
