import { CgProfile } from "react-icons/cg";
import { FaEdit } from "react-icons/fa";
import { MdDelete } from "react-icons/md";
import { deleteDoc , doc } from 'firebase/firestore';
import { db } from '../config/firebase';
import AddAndUpdate from "./AddAndUpdate";
import useDisclose from "../hooks/useDisclose";



const ContactCard = ({item}) => {
     const {isOpen,onOpen,onClose}=useDisclose();

    //delete contact
  async function deleteContact(id){
      try {
        await deleteDoc(doc(db,'contact',id));
        alert("Contact Deleted Successfully!");
      } catch (error) {
        console.log(error);
      }
  }

  return (
        <>
            <div key={item.id} className='w-[340px] bg-amber-200 rounded-md p-2 flex  justify-between items-center'>
              <CgProfile className='text-amber-600 text-3xl' />
              <div className='flex flex-col'>
                <p className='font-medium'>{item.name}</p>
                <p>{item.email}</p>
              </div>
              <FaEdit className='text-3xl' onClick={onOpen}/>
              <MdDelete className='text-3xl text-amber-600' onClick={()=>(deleteContact(item.id))}/>
            </div>
            <AddAndUpdate isOpen={isOpen} onClose={onClose} isUpdate={true} contact={item}/>
        </>
  )
}

export default ContactCard