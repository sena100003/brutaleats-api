// TODO: write one error handler for the whole API.
// See Part 3 (Response format).

const errorHandler = (err, req, res, next) =>{
    console.error(err.stack);
    
    if(err.name === 'ValidationError'){
        return res.status(400).json({
            success: false,
            erroe: err.message,
        });
    }
    
    if(err.name === 'CastError'){
        return res.status(400).json({
            success: false,
            error: 'Invalid id',
        });
    }
    
    res.status(500).json({
        success: false,
        error: 'Internal server error',
    });
};

export default errorHandler;