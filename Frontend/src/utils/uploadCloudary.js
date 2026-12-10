/*const upload_preset = "dtxjnrz5t"
const cloud_name = "doctor-booking-system"

const uploadImageToCloudinary = async (file) => {
  const uploadData = new FormData();
  uploadData.append("file", file);
  uploadData.append("upload_preset", upload_preset);
  uploadData.append('cloud_name',cloud_name)

  const res = await fetch(
    `https://api.cloudinary.com/v1_1/${cloud_name}/image/upload`,
    {
      method: "POST",
      body: uploadData,
    }
  );

  const data = await res.json();
  return data;
};


export default uploadImageToCloudinary;
*/

const cloud_name = "dtxjnrz5t";
const upload_preset = "doctor-booking-system";

const uploadImageToCloudinary = async (file) => {
  const uploadData = new FormData();
  uploadData.append("file", file);
  uploadData.append("upload_preset", upload_preset);

  const res = await fetch(
    `https://api.cloudinary.com/v1_1/${cloud_name}/image/upload`,
    {
      method: "POST",
      body: uploadData,
    }
  );

  const data = await res.json();
  console.log(data);
  return data;
};

export default uploadImageToCloudinary;

