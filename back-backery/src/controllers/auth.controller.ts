import { Request, Response, NextFunction } from 'express';


export const login = (request: Request, response: Response)=>{

    const {user, password} = request.body;
    if(user === 'rogerr09' && password == '1234'){

    response.send({
        error: false,
        data: {
            name: 'Roger',
            token: "sdasdsaddsa123e219eonsaodc"
        },
        message: 'Login ok'
    })
    return;
    }

    response.send({
        error: true,
        data: null,
        message: 'login failed'
    });
    return;
}