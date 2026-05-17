export default function validate(req, res, next){
    const {minCredits, maxCredits}= req.query;
    const min = minCredits? Number(minCredits): null;
    const max = maxCredits? Number(maxCredits): null;
    if(minCredits &&(!Number.isInteger(min)|| min <0)){
        return res.status(400).send("minCredits must be valid")
    }
    if(maxCredits &&(!Number.isInteger(max)|| max <0)){
        return res.status(400).send("maxCredits must be valid")
    }
    if(min!==null && max!==null && min>max){
        return res.status(400).send("Min can be greater that max");
    }
    next();
}