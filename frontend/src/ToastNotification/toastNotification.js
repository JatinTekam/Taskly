import { toast } from "react-toastify";

export function SuccessMsg(msg){
toast.success(`${msg}`, {
position: "top-center",
autoClose: 5000,
hideProgressBar: false,
closeOnClick: false,
pauseOnHover: true,
draggable: true,
progress: undefined,
theme: "dark",
//transition: Slide,
});
}


export function ErrorMsg(msg){
toast.error(`${msg}`, {
position: "top-center",
autoClose: 5000,
hideProgressBar: false,
closeOnClick: false,
pauseOnHover: true,
draggable: true,
progress: undefined,
theme: "dark",
//transition: Bounce,
});
}