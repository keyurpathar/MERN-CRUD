
const workersModel = require("../models/workersModel");


// add workers 

const postSingleWorker = async (req, res) => {

    try {

        const newWorker = await workersModel.create(req.body);

        if (!newWorker) return res.status(400).json({
            sucess: false,
            message: "Data not found",
            data: null
        });

        res.status(200).json({
            sucess: true,
            message: "data added sucessfully",
            data: newWorker
        })

    }

    catch (err) {
        res.status(500).json({
            sucess: false,
            message: "internal server error ",
            data: err
        })
    }

}

// fetch wrokers 

const fetchSingleWorker = async (req, res) => {

    try {

        // const fetchWorker = await workersModel.find();

        const page = parseInt(req.query.page) || 1
        const limit = parseInt(req.query.limit) || 3

        const fetchWorker = await workersModel.paginate({}, {
            page: page,
            limit: limit
        })

        if (!fetchWorker) return res.status(400).json({
            sucess: false,
            message: "Data not found",
            data: null
        });

        res.status(200).json({
            sucess: true,
            message: "data fetched sucessfully",
            data: fetchWorker
        })

    }

    catch (err) {
        res.status(500).json({
            sucess: false,
            message: "internal server error ",
            data: err
        })
    }

}

// delete worker 

const deleteSingleWorker = async (req, res) => {

    try {

        const id = req.params.id;

        const deleteWorker = await workersModel.findByIdAndDelete(id);

        if (!deleteWorker) return res.status(400).json({
            sucess: false,
            message: "Data not found",
            data: null
        });

        res.status(200).json({
            sucess: true,
            message: "data deleted sucessfully",
            data: deleteWorker
        })

    }

    catch (err) {
        res.status(500).json({
            sucess: false,
            message: "internal server error ",
            data: err
        })
    }

}

// update worker 

const updateSingleWorker = async (req, res) => {

    try {

        const id = req.params.id;
        const newWorkerData = req.body

        const updateWorker = await workersModel.findByIdAndUpdate(id, newWorkerData, { returnDocument: "after" });

        if (!updateWorker) return res.status(400).json({
            sucess: false,
            message: "Data not found",
            data: null
        });

        res.status(200).json({
            sucess: true,
            message: "data updated sucessfully",
            data: updateWorker
        })

    }

    catch (err) {
        res.status(500).json({
            sucess: false,
            message: "internal server error ",
            data: err
        })
    }

}

module.exports = { postSingleWorker, fetchSingleWorker, deleteSingleWorker, updateSingleWorker }