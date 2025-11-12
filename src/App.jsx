import { useEffect, useState } from 'react'
import './App.css'
import Navbar from './components/Navbar';
import { FaSearch } from "react-icons/fa";
import { FaCirclePlus } from "react-icons/fa6";
import { collection, onSnapshot} from 'firebase/firestore';
import { db } from './config/firebase';
import AddAndUpdate from './components/AddAndUpdate';
import ContactCard from './components/ContactCard';
import useDisclose from './hooks/useDisclose';
import NotFoundContact from './components/NotFoundContact';


function App() {
  const [contacts, setContacts] = useState([]);
  const {isOpen,onOpen,onClose}=useDisclose();


  //firebase network call...
  useEffect(() => {
    async function getContacts() {
      try {
        const contactRef = collection(db, "contact");
        onSnapshot(contactRef,(snapshot)=>{
              const contactList = snapshot.docs.map((doc) => {
              return {
                id: doc.id,
                ...doc.data()
              };
        });
        setContacts(contactList);
        return contactList;
        });
      } catch (error) {
        console.log(error);
      }
    }
    getContacts();

  }, []);
  //.....

  //search part
  function filterContacts(event){
     const value=event.target.value;
    
     const contactRef = collection(db, "contact");
     onSnapshot(contactRef,(snapshot)=>{
              const contactList = snapshot.docs.map((doc) => {
              return {
                id: doc.id,
                ...doc.data()
              };
        });

        const filteredContact=contactList.filter((item)=>{
            return item.name.toLowerCase().includes(value.toLowerCase());
        })
        setContacts(filteredContact);
        return filteredContact;
  })

  }
  

  return (
    <div className='max-w-[370px] mx-auto'>
      <Navbar />
      <div className='m-4 flex gap-2'>
        <div className='border-1 border-white rounded-lg flex gap-2.5 items-center p-1 w-[300px]'>
          <FaSearch className='text-white ' />
          <input type='text' placeholder='Search Contact' name='search' className='text-white outline-0' onChange={filterContacts}></input>
        </div>
        <FaCirclePlus onClick={onOpen} className='text-white text-4xl cursor-pointer' />
      </div>
      {/* contact card */}
      <div className='w-[370px]  flex flex-col gap-2.5 mt-1 px-4'>
        {
          contacts.length <= 0 ? <NotFoundContact/> : contacts.map((item) => {
            return (
              <ContactCard key={item.id} item={item}/>
            )
          })
        }
      </div>
      <AddAndUpdate isOpen={isOpen} onClose={onClose}/>
    </div>
  )
}

export default App
