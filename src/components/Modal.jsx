import { IoMdClose } from "react-icons/io";

const Modal = ({ isOpen, onClose , children}) => {
    return (
        <div>
            {
                isOpen ? (<div className="fixed inset-0 flex items-center justify-center bg-black/30 backdrop-blur-sm z-40">
                        <div className="relative z-50 min-h-[200px] min-w-[260px] bg-white p-4 m-auto">
                            <div className="flex justify-end"><IoMdClose onClick={onClose} className="text-2xl" /></div>
                            <div>{children}</div>
                        </div>
                    </div>) : null
            }
        </div>
        )
}

 export default Modal