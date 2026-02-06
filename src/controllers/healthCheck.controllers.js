import {ApiResponse} from "../utils/api-response.js"
import {asyncHandler} from "../utils/async-handler.js"

// const healthCheck = (req, res) => {
//     try {
//   res.status(200).json(new ApiResponse(200, null, "server is healthy"))
// } catch (error) {
//     res.status(500).json(new ApiError(500, "Internal Server Error", [error.message]) );
// }
// }
const healthCheck = asyncHandler( async (req, res) => {
    res.status(200).json(new ApiResponse(200, null, "Server is healthy"))
})
export {healthCheck}

