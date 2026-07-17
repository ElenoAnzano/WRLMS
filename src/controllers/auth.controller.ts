import {Request, Response} from "express";

export const login = (req: Request, res: Response) => {
  
    res.json({
        message: "Login controller working"
    });
};

export const register = (req: Request, res: Response) => {
    res.json({
        message: "Register controller working"
    });
}

export const logout = (req: Request, res: Response) => {
    res.json({
        message: "Logout controller working"
    })
}

export const forgotpassword = (req: Request, res: Response) => {
    res.json({
        message: "Forgot password controller working"
    })
}