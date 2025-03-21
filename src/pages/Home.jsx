import axios from "axios";
import { useState } from "react"


const Home = () => {
  const [image, setImage] = useState(null);
  const [message, setMessage] = useState("");

  const handleChange = (e) =>{
    setImage(e.target.files[0]);
    console.log(e.target.files[0]);

  }
  const handleUpload = async (e) =>{
    e.preventDefault();
    if(!image){
      setMessage(" please select an image!")
      return;
    }
    const formData = new FormData();
    formData.append('image', image);
    try {
      const response = await axios.post("http://localhost:3000/apload",formData,{
        headers:{
          'Content-Type':'multipart/form-data'
        }
      })
      setMessage(response.data.message)
      console.log(response.data.message)
      
    } catch (error) {
      setMessage('failed to upload image !');
      console.log( error.message)
      
    }

  }
  return (
    <div>
      <h1 className='text-2xl font-bold text-center text-blue-600 p-7'>Hello Wellcome</h1>
      <div>
        <form onSubmit={handleUpload} action="">
          <input onChange={handleChange} type="file" />
          <button onSubmit={handleUpload} type="submit" className="border rounded-md shadow-md px-3 py-3 bg-blue-500 text-white hover:bg-sky-600">upload</button>
        </form>
      </div>
    </div>
  )
}

export default Home




