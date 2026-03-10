import { Button, TextField } from '@mui/material'
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { useFormik } from 'formik';
import * as yup from "yup";
import { useEffect, useState } from 'react';
import axios from 'axios';
import { ToastContainer, toast, Bounce } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';
import dayjs from "dayjs";
import Pagination from '@mui/material/Pagination';



const App = () => {

  const [workers, setWorkers] = useState([]);
  const [editId, setEditId] = useState(null);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const handleEdit = (worker) => {

    setEditId(worker._id)

    formik.setValues({
      name: worker.name,
      number: worker.number,
      age: worker.age,
      city: worker.city,
      date: dayjs(worker.date)
    })

  }


  useEffect(() => {

    const getWorker = async () => {
      const res = await axios.get(`http://localhost:6969/workerList?page=${page}&limit=3`)
      setWorkers(res.data.data.docs);
      setTotalPages(res.data.data.totalPages)
    }

    getWorker()

  }, [page])

  const deleteWorker = async (id) => {

    try {

      let deletedData = await axios.delete(`http://localhost:6969/workerList/${id}`)

      setWorkers(workers.filter(worker => worker._id !== id))

      toast.success("worker deleted")
    }

    catch (err) {
      console.log(err);
      toast.error("deletion failed")
    }

  }

  const updateWorker = async (id, newData) => {
    try {

      const res = await axios.patch(`http://localhost:6969/workerList/${editId}`, formik.values);

      const updatedWorker = res.data.data; // backend should return updated worker

      setWorkers(
        workers.map(worker =>
          worker._id === editId ? updatedWorker : worker
        ))

    }
    catch (err) {
      console.log(err)
      toast.error("updation is wrong");
    }
  }

  const formik = useFormik({
    initialValues: {
      name: "",
      number: "",
      age: "",
      city: "",
      date: null
    },

    validationSchema: yup.object({

      name: yup.string().required("Name is Required"),

      number: yup.string()
        .matches('^(0|91)?[6-9][0-9]{9}$', "only number are allowed")
        .required("Number is required"),

      age: yup.number()
        .typeError("age must be an number")
        .min(18)
        .max(70)
        .required(),

      city: yup.string()
        .required(),

      date: yup.date()
        .nullable()
        .required("Date is required")

    })

    ,

    onSubmit: async (value, { resetForm }) => {

      try {
        if (editId) {
          await updateWorker()
          toast.success("Worker updated")
          resetForm()
          return
        }

        const postRes = await axios.post('http://localhost:6969/workerList', value);
        const getRes = await axios.get(`http://localhost:6969/workerList?page=${page}&limit=3`)
        setWorkers(getRes.data.data.docs)
        setTotalPages(getRes.data.data.totalPages)

        toast.success("Worker added")

        resetForm()
      }
      catch (err) {
        toast.error("something went wrong")
        console.log(err)
      }

    }
  })

  return (

    <div className='py-2'>

      <h1 className='text-center text-5xl font-semibold'>Add worker</h1>

      <form
        onSubmit={formik.handleSubmit}
        className='flex flex-col items-center gap-4 my-4  '>

        <TextField
          id="outlined-basic"
          label="Enter Name"
          variant="outlined"
          className='w-1/3'
          name='name'
          onChange={formik.handleChange}
          value={formik.values.name}
          error={formik.touched.name && Boolean(formik.errors.name)}
          helperText={formik.touched.name && formik.errors.name}
        />



        <TextField
          id="outlined-basic"
          label="Enter Number"
          variant="outlined"
          className='w-1/3'
          name='number'
          onChange={formik.handleChange}
          value={formik.values.number}
          error={formik.touched.number && Boolean(formik.errors.number)}
          helperText={formik.touched.number && formik.errors.number}
        />

        <TextField
          id="outlined-basic"
          label="Enter Age"
          variant="outlined"
          className='w-1/3'
          name='age'
          onChange={formik.handleChange}
          value={formik.values.age}
          error={formik.touched.age && Boolean(formik.errors.age)}
          helperText={formik.touched.age && formik.errors.age}
        />

        <TextField
          id="outlined-basic"
          label="Enter City"
          variant="outlined"
          className='w-1/3'
          name='city'
          onChange={formik.handleChange}
          value={formik.values.city}
          error={formik.touched.city && Boolean(formik.errors.city)}
          helperText={formik.touched.city && formik.errors.city}

        />

        <LocalizationProvider
          dateAdapter={AdapterDayjs}

        >
          <DatePicker
            label="Enter Date"
            className="w-1/3"
            name='date'
            onChange={(newValue) => {
              formik.setFieldValue("date", newValue);
            }}
            value={formik.values.date}
            slotProps={{
              textField: {
                name: "date",
                onBlur: formik.handleBlur,
                error: formik.touched.date && Boolean(formik.errors.date),
                helperText: formik.touched.date && formik.errors.date,
              }
            }}
          />
        </LocalizationProvider>

        <Button
          variant="outlined"
          type='submit'
          sx={{ fontWeight: "500" }}
          className='w-1/5'
        >{editId ? "update" : "submit"}</Button>

      </form>

      <ToastContainer
        position="top-right"
        autoClose={3000}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss={false}
        draggable={false}
        theme="light"
        transition={Bounce}
      />

      <div
        id='workerData'
        className='px-10'
      >

        <h1 className='text-center text-4xl'>Worker Data</h1>
        <section className='my-4 flex flex-wrap justify-center gap-2'>

          {workers.length === 0 ? (

            <p className='text-center text-3xl text-red-400'>No data found</p>

          ) : (

            workers.map((dets) => (

              <div
                key={dets._id}
                className='border rounded-lg p-2'
              >

                <p className='text-xl'>Name : {dets.name}</p>
                <p className='text-xl'>Age : {dets.age}</p>
                <p className='text-xl'>Number : {dets.number}</p>
                <p className='text-xl'>Date : {dets.date}</p>
                <p className='text-xl'>City : {dets.city}</p>

                <Button
                  variant="contained"
                  color="primary"
                  onClick={() => handleEdit(dets)}
                >
                  Edit
                </Button>

                <Button
                  variant="contained"
                  color="error"
                  onClick={() => deleteWorker(dets._id)}
                >
                  Delete
                </Button>

              </div>

            ))

          )}

        </section>

        <div className='flex justify-center my-10'>


        <Pagination
          count={totalPages}
          page={page}
          onChange={(e, value) => setPage(value)}
          color="primary"
          
          />

          </div>
      </div>

    </div>

  )
}

export default App

