
export default function logger(req, res, next){
    console.log("--------req log--------");
    console.log("HTTP method:", req.method);
    console.log("Request path:", req.path);
    console.log("Quries:", req.query)
    console.log("Time", new Date().toISOString());
    next();
}