import { useState } from 'react';
import Modal from './Modal';
import { addDoc, collection, doc, updateDoc,  } from 'firebase/firestore';
import { db } from '../config/firebase';

const AddAndUpdate = ({ isOpen, onClose, isUpdate, contact}) => {
    const [name, setName] = useState(isUpdate ? contact.name : '');
    const [email, setEmail] = useState(isUpdate ? contact.email : '');

    async function addContact(contact) {
        try {
            const contactRef = collection(db, 'contact');
            await addDoc(contactRef, contact);
            onClose();
            alert("Contact Added Successfully!");
        } catch (error) {
            console.log(error);
        }
    }

    async function updateContact(contact,id) {
        try {
            const contactRef = doc(db, 'contact', id);
            await updateDoc(contactRef, contact);
            onClose();
            alert("Contact Updated Successfully!");
        } catch (error) {
            console.log(error);
        }
    }

    function handleSubmit(event) {
        event.preventDefault();
        console.log(name, email);
        isUpdate ? updateContact({ name, email }, contact.id) : addContact({ name, email });
        setName('');
        setEmail('');
    }

    return (
        <div>
            <Modal isOpen={isOpen} onClose={onClose}>
                <form className='flex flex-col gap-4' onSubmit={handleSubmit}>
                    <div className='flex flex-col'>
                        <label htmlFor='name'>Name</label>
                        <input type='text' name='name' value={name} className='border rounded p-1' required onChange={(e) => (setName(e.target.value))} />
                    </div>
                    <div className='flex flex-col'>
                        <label htmlFor='email'>Email</label>
                        <input type='email' name='email' value={email} className='border rounded p-1' min="18" max="99" required onChange={(e) => (setEmail(e.target.value))} />
                    </div>
                    <button className='self-end bg-amber-600 p-2 rounded'>{isUpdate ? "update" : "add"} contact</button>
                </form>
            </Modal>
        </div>
    )
}

export default AddAndUpdate