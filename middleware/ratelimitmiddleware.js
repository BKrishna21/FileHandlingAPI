import express from 'express';

//rate limiting using fixed window concept

// const limit=5;
// const windowsize=60*1000;

// let requestcount=0;
// let windowstarttime=Date.now();




// function checkratelimit(req,res,next) {
//     const currenttime=Date.now();

//     if(currenttime-windowstarttime > windowsize){
//         windowstarttime=currenttime;
//         requestcount=1;
//         return next();
//     }
//     if(requestcount < limit){
//         requestcount++;
//         return next();        
//     }

//     return res.status(429).json({ message:"Too many requests, try after some time" });
// }

// export { checkratelimit };

//rate limiting using sliding window approach [optimized code using queue]

// const limit=2;
// const windowsize=60*1000;

// let requesttimestamps=[];

// function checkratelimit(req,res,next){

//     const currenttime=Date.now();

//     while( requesttimestamps.length > 0 && currenttime-requesttimestamps[0]>=windowsize){
//         requesttimestamps.shift();
//     }

//     if(requesttimestamps.length >= limit){
//         const earliesttimestamp=requesttimestamps[0];
//         const retryafter= Math.ceil( 
//             (windowsize-(currenttime-earliesttimestamp))/1000
//         )

//         res.setHeader("Retry-After", retryafter);

//         return res.status(429).json({ 
//             status:"too many requests, retry after some time"
//         })
//     }

//     requesttimestamps.push(currenttime);
//     next();
// }

// export { checkratelimit };


//rate limiting using token bucket algorithm

const capacity=3;
const refillrate=1;

let tokens = capacity;
let lastrefilltime=Date.now();

function checkratelimit(req,res,next){

    const currenttime=Date.now();

    const timepassed=(currenttime-lastrefilltime)/1000;
    const refilltokens=timepassed*refillrate;

    tokens=Math.min(capacity,tokens+refilltokens);
    lastrefilltime=currenttime;

    if(tokens>=1){
        tokens-=1;

        res.setHeader("X-RateLimit-Limit",capacity);
        res.setHeader("X-RateLimit-Remaining",Math.floor(tokens));

        return next();
    }

    const retryafter= Math.ceil((1-tokens)/refillrate);

    res.setHeader("X-RateLimit-Limit",capacity);
    res.setHeader("X-RateLimit-Remaining",Math.floor(tokens));
    res.setHeader("Retry-After",retryafter);

    return res.status(429).json({ 
        message:"too many requests,try again later"
    })
}

export { checkratelimit };