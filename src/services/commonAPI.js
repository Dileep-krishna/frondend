import axios from "axios";

const commonAPI = async (method, url, body, headers) => {
  console.log("Api method ", method);
  console.log("api url", url);
  console.log("api body ", body);
  console.log("api headers", headers);

  try {
    const response = await axios({
      method,
      url,
      data: body,
      headers: headers, // ✅ FIXED
    });

    console.log("full api response", response);

    return response; // ✅ VERY IMPORTANT
  } catch (error) {
    console.log("api failed");
    console.log("error message:", error.message);
    console.log("error response:", error?.response);
    console.log("error data:", error?.response?.data);

    return error?.response; // ✅ return error also
  }
};

export default commonAPI;