export default function auth(req, res , next){
    const {token}= req.query;
    const token_validate= "xyz123";
    if(!token){
        return res.status(401).send("Token is require");
    }
    if(token!== token_validate){
        return res.status(401).send("Invalid");
    }
    next();
}